import type { GameArticle } from '@/lib/game-articles';

// 2026年10月中旬〜12月に発売される新作の個別記事。発売の数週間前に公開して、
// 発売日までに検索に載るようにしています。Steamストア・公式のお知らせで
// 確認した内容だけを載せています（確認日は各記事のcheckedAt）。
// STEPのidは解決報告（D1）の集計キーなので、公開後は変更しないでください。

type Draft = Omit<GameArticle, 'symptoms' | 'seoTitle' | 'status'> & {
  seoTitle?: string;
};

const make = (draft: Draft): GameArticle => ({
  status: 'verified',
  symptoms: draft.steps.map((step) => ({ label: step.title, target: step.id })),
  seoTitle: draft.title,
  ...draft,
});

const steamVerify =
  'Steam：ライブラリでゲームを右クリック→「プロパティ」→「インストール済みファイル」→「ゲームファイルの整合性を確認」';
const driverUpdate =
  'NVIDIAはNVIDIA App、AMDはAMD Software: Adrenalin Edition、IntelはIntelの公式サイトから最新のドライバーに更新し、PCを再起動する';
const winver =
  'Windows + R →「winver」と入力してEnterを押し、表示されたWindowsのバージョンを確認する';

export const upcomingReleaseArticles: GameArticle[] = [
  make({
    gameSlug: 'castlevania-belmonts-curse',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-11-09',
    seoTitle:
      'Castlevania: Belmont’s Curse（悪魔城）が起動しない・黒い画面の対処法【PC版】',
    title:
      'Castlevania: Belmont’s Curse（キャッスルヴァニア ベルモンドの呪い）が起動しない・黒い画面のまま進まない時の対処法【PC版】',
    shortTitle: '起動しない・黒い画面',
    targetVersion:
      'Steam版・Ver.1.1.4（11月6日）とKONAMIの不具合のお知らせ（2026年11月9日確認）',
    symptom:
      'PC版が起動しない、黒い画面のまま進まない、起動直後に落ちる、コントローラーが反応しない、Midnight Editionのアートギャラリーや特典が見当たらない場合の確認手順です。',
    conclusion:
      'KONAMIは、垂直同期（V-Sync）がOFFでFPSが「無制限」のとき、高リフレッシュレートのモニターでゲームが起動せず黒い画面になる不具合を認めています。まずゲームをVer.1.1.4以降に更新し、それでも起動しない時は、Windowsでモニターのリフレッシュレートを一時的に60Hz未満に下げてゲームを起動し、映像設定でV-SyncをONにしてから元に戻します（公式の手順）。動作環境は最低・推奨ともWindows 11です。',
    description:
      '2026年10月15日に発売されました。10月16日のVer.1.1.3で黒い画面の不具合への対策が配信され、11月6日のVer.1.1.4では、条件によって読み込み後に画面が黒いままになる問題の修正と、V-Syncをオフにすると起動しない問題への追加の対策が入りました。Ver.1.1.4からは、タイトル画面の下にバージョン番号が表示されます。日本語は字幕と音声の両方に対応しています。',
    causes: [
      'V-SyncがOFF・FPSが「無制限」で、高リフレッシュレートのモニターを使っている（KONAMIが確認している不具合）',
      'ゲームがVer.1.1.4より古い',
      'Windows 11ではない（最低環境からWindows 11）',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
      'Steam Inputの設定とコントローラーの相性',
      'アートギャラリーを本編の中で探している（別アプリ）',
    ],
    quickFacts: [
      {
        label: '黒い画面で起動しない（公式の回避策）',
        value:
          'リフレッシュレートを60Hz未満に→ゲームの映像設定でV-SyncをON→ゲームを終了→リフレッシュレートを元に戻す',
      },
      {
        label: '修正アップデート',
        value:
          'Ver.1.1.3（10月16日）・Ver.1.1.4（11月6日。読み込み後の黒い画面の修正と、V-Syncオフで起動しない問題への追加の対策）',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 11／Core i5 8400／GTX 1650／メモリ16GB／DirectX 11／10GB',
      },
      {
        label: '推奨動作環境',
        value: 'Windows 11／Core i5 10400／RTX 3060／メモリ16GB',
      },
      {
        label: '発売日',
        value: '2026年10月15日',
      },
      {
        label: 'コントローラー',
        value:
          'フルコントローラーサポート・ゲームパッド推奨。DualSense対応、キーボードだけでも遊べる（Steamストアの表記）',
      },
      {
        label: 'Midnight Edition',
        value:
          '本編＋デジタルサウンド＆アートギャラリー（別アプリ）＋ゲーム内アイテム3種',
      },
    ],
    diagnosis: [
      {
        symptom: '起動すると黒い画面のまま進まない',
        cause: 'V-Sync OFF・FPS無制限と高リフレッシュレート',
        stepId: 'step-5',
      },
      {
        symptom: 'Windows 10のPCで起動しない',
        cause: '動作環境を満たしていない',
        stepId: 'step-1',
      },
      {
        symptom: '回避策を試しても起動直後に落ちる',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-2',
      },
      {
        symptom: 'コントローラーが反応しない・ボタンがずれる',
        cause: 'Steam Inputの設定',
        stepId: 'step-3',
      },
      {
        symptom: 'アートギャラリーがゲーム内に見当たらない',
        cause: '本編とは別のアプリケーション',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-5',
        title: '黒い画面のまま起動しない時は、V-SyncをONにする（公式の回避策）',
        summary:
          'KONAMIは、V-SyncがOFFでFPSが「無制限」の設定だと、ゲームが起動できないことがあると発表しています。黒い画面のままでは設定画面に入れないため、一時的にモニターのリフレッシュレートを下げて起動します。',
        time: '約10分',
        risk: 'low',
        actions: [
          'Steamでゲームを最新版（Ver.1.1.4以降）に更新する。起動できたら、タイトル画面の下に表示されるバージョン番号で確認できる',
          'それでも起動しない時：Windowsの「設定」→「システム」→「ディスプレイ」→「ディスプレイの詳細設定」で、リフレッシュレートを60Hz未満にする',
          'ゲームを起動し、タイトル画面の「設定（Settings）」→「映像（Video）」で「V-Sync」をONにして、ゲームを一度終了する',
          'Windowsのリフレッシュレートを元の値に戻し、通常の起動で同じ黒画面が再発するか確認する。公式の回避策であり、このPCでの改善結果は実際の表示で判断する',
        ],
        note: '60Hz未満が選べないモニターもあります。何度試しても起動しない場合は、KONAMIのカスタマーサポートに問い合わせるよう公式が案内しています。',
      },
      {
        id: 'step-1',
        title: 'Windows 11と動作環境を確認する',
        summary:
          'Steamストアの動作環境は、最低・推奨ともWindows 11と記載されています。',
        time: '約3分',
        risk: 'low',
        actions: [
          winver,
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」→「GPU」で、GTX 1650以上か確認する',
          'メモリ16GB以上、空き容量10GB以上が必要',
        ],
      },
      {
        id: 'step-2',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
      {
        id: 'step-3',
        title: 'コントローラーはSteam InputのON・OFFを比べる',
        summary:
          '本作はフルコントローラーサポートで、DualSenseにも対応しています（Steamストアの表記）。反応しない時は、Steam側の変換が原因のことがあります。',
        time: '約5分',
        risk: 'low',
        actions: [
          'コントローラーをUSBの有線で1台だけつなぐ',
          'Steamのライブラリでゲームを右クリック→「プロパティ」→「コントローラー」で、Steam Inputの設定を切り替えて比べる',
          '他のコントローラー変換ツールを使っている場合は終了してから起動する',
        ],
        note: 'Steam Inputの切り替え方は「Steam Inputでコントローラーが反応しない時の設定」で詳しく解説しています。',
      },
      {
        id: 'step-4',
        title: 'アートギャラリーと特典の場所を確認する',
        summary:
          'Midnight Editionの「デジタルサウンド＆アートギャラリー」は、本編とは別のアプリケーションです（Steamストアの記載）。100枚以上のアートワークと、ゲーム内の楽曲を聴けるサウンドプレイヤーが入っています。',
        time: '約3分',
        risk: 'low',
        actions: [
          'Steamのライブラリで、本編とは別にアートギャラリーが入っているか確認する',
          'Midnight Editionのゲーム内アイテムは、トレバースタイルコスチューム・サイファスタイルコスチューム・家族の肖像（魔導器）の3種',
          '予約特典はアルカードスタイルコスチューム（予約購入した場合だけ付く）',
        ],
        note: 'ゲーム内での特典の受け取り方は、発売時の公式の案内もあわせて確認してください。',
      },
    ],
    avoid: [
      '動作環境を満たしていないPCで、非公式の改造ツールを使って起動させようとしない',
      'Midnight Editionと単品の特典を重複して買わないよう、購入前に内容を確認する',
    ],
    cautions: [
      'Ver.1.1.4（11月6日）で黒い画面の問題に追加の対策が入りました。それでも起動しない場合は、上の回避策を試し、KONAMIの最新のお知らせもあわせて確認してください。',
      'Steam Deckでは一部の画面表示が画面外にはみ出す不具合を、KONAMIが確認しています（修正を検討中）。',
    ],
    faqs: [
      {
        question: '144Hzや240Hzのモニターで、起動すると黒い画面のままです。',
        answer:
          'KONAMIが確認している不具合です。V-SyncがOFFでFPSが「無制限」だと起動できないことがあります。Ver.1.1.4以降に更新し、それでも直らなければ、Windowsでリフレッシュレートを一時的に60Hz未満にして起動し、映像設定でV-SyncをONにしてから元の値に戻してください（公式の手順）。',
      },
      {
        question: 'Windows 10で遊べますか？',
        answer:
          'Steamストアの動作環境は、最低・推奨ともWindows 11と記載されています。',
      },
      {
        question: '日本語の音声はありますか？',
        answer:
          'Steamストアの対応言語では、日本語はインターフェース・字幕に加えて音声にも対応しています。',
      },
      {
        question: 'GTX 1660のPCで動きますか？',
        answer:
          '最低環境のGPUはGTX 1650で、GTX 1660はそれより上です。推奨環境はRTX 3060です。OSがWindows 11であることも確認してください。',
      },
    ],
    sources: [
      {
        label:
          'KONAMI公式：不具合に関するお知らせ（V-Sync OFF・FPS無制限で起動できない時の手順）',
        url: 'https://www.konami.com/games/castlevania/belmonts_curse/jp/ja/noti_261014',
      },
      {
        label:
          'Steamニュース（公式）：Ver.1.1.3（高リフレッシュレートの黒い画面）・Ver.1.1.4（読み込み後の黒い画面・V-Syncオフで起動しない問題）',
        url: 'https://store.steampowered.com/news/app/4231820',
      },
      {
        label:
          'Steamストア：Castlevania: Belmont’s Curse（動作環境・対応言語・Midnight Edition）',
        url: 'https://store.steampowered.com/app/4231820/',
      },
      {
        label: 'Steamニュース（公式）：10月15日発売の発表',
        url: 'https://store.steampowered.com/news/app/4231820',
      },
    ],
    related: [],
    metaDescription:
      'Castlevania: Belmont’s Curse PC版が起動しない・黒い画面のまま進まない時の対処法。KONAMI公式の回避策（リフレッシュレートを60Hz未満にしてV-SyncをON）、Ver.1.1.3の修正、Windows 11の動作環境、Steam Inputの切り替え、Midnight Editionの内容まで解説。',
  }),
  make({
    gameSlug: 'tales-of-eternia-remastered',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-10-17',
    seoTitle:
      'テイルズ オブ エターニア リマスターが起動しない時の対処法【PC版】',
    title:
      'テイルズ オブ エターニア リマスターが起動しない・画面がおかしい時の対処法【PC版・Steam】',
    shortTitle: '起動しない・表示の確認',
    targetVersion: 'Steam版・2026年10月17日時点の公式情報（発売後）',
    symptom:
      'PC版が起動しない、起動直後に落ちる、DirectX 12で起動できない、コントローラーが反応しない、デラックスエディションの特典が見当たらない場合の確認手順です。',
    conclusion:
      'Steamの要件欄にはGTX 650 Ti（1GB）が記載されていますが、これだけで起動可能とは判断できません。ただしSteamストアの動作環境はWindows 11と記載されており、DirectX 12を使うにはWindows 10（バージョン1809以降）とVRAM 4GB以上のGPUが必須と注記されています。起動しない時は、Windowsのバージョン、GPUのVRAM、ドライバーの順に確認します。',
    description:
      '日本時間2026年10月16日7時に発売されました（公式の太平洋時間10月15日15時）。2005年に発売された版をもとにしたリマスターで、目的地の表示、エンカウントのOFF、オート戦闘の高速モードなどの便利機能が追加されています。',
    causes: [
      'Windowsのバージョンが要件を満たしていない',
      'GPUのVRAMが4GB未満でDirectX 12が使えない',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
      'Steam Inputの設定とコントローラーの相性',
    ],
    quickFacts: [
      {
        label: '動作環境（最低・推奨とも）',
        value:
          'Windows 11／Core i3-8100・Ryzen 3 3100／GTX 650 Ti（1GB）・HD 7770（2GB）・Arc A310（4GB）／メモリ4GB／8GB',
      },
      {
        label: 'DirectX 12の条件',
        value:
          'Windows 10（1809以降）とVRAM 4GB以上のGPUが必須（Steamストアの注記）',
      },
      {
        label: '発売日時',
        value: '日本時間 2026年10月16日 7:00',
      },
      {
        label: 'セーブ',
        value: 'Steamクラウド対応（Steamストアの表記）',
      },
      {
        label: 'デラックスエディション',
        value:
          'デジタルアートブック・サウンドトラック（109曲）・戦闘BGMパック・成長サポートアイテムセット',
      },
    ],
    diagnosis: [
      {
        symptom: '古いWindowsのPCで起動しない',
        cause: 'OSのバージョン',
        stepId: 'step-1',
      },
      {
        symptom: 'DirectX 12のエラーが出る・古いGPUで起動しない',
        cause: 'VRAM 4GB未満',
        stepId: 'step-2',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-3',
      },
      {
        symptom: 'コントローラーが反応しない',
        cause: 'Steam Inputの設定',
        stepId: 'step-4',
      },
      {
        symptom: '戦闘曲が変わらない・成長アイテムがない',
        cause: 'デラックスエディションの内容',
        stepId: 'step-5',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Windowsのバージョンを確認する',
        summary:
          'Steamストアの動作環境は、最低・推奨ともWindows 11と記載されています。',
        time: '約3分',
        risk: 'low',
        actions: [
          winver,
          'Windows 10の場合、注記にある「バージョン1809以降」かどうかも確認する',
        ],
      },
      {
        id: 'step-2',
        title: 'GPUのVRAMが4GB以上か確認する',
        summary:
          'Steamストアには、DirectX 12を有効にするにはVRAM 4GB以上のGPUが必須と注記されています。最低環境のGTX 650 Ti（1GB）・HD 7770（2GB）は4GB未満です。',
        time: '約3分',
        risk: 'low',
        actions: [
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」→「GPU」で、「専用GPUメモリ」の容量を確認する',
          'DirectX 12のエラーが出て、専用GPUメモリが4GB未満なら、その注記を満たしていないことを記録して公式サポートへ確認する。エラーだけで原因を確定しない',
        ],
        note: 'VRAM 4GB未満のGPUで、DirectX 12以外の方法で起動できるかどうかは、Steamストアに記載がありません。発売時の公式の案内を確認してください。',
      },
      {
        id: 'step-3',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
      {
        id: 'step-4',
        title: 'コントローラーはSteam InputのON・OFFを比べる',
        summary:
          '本作はフルコントローラーサポートで、DUALSHOCK・DualSenseにも対応しています（Steamストアの表記）。',
        time: '約5分',
        risk: 'low',
        actions: [
          'コントローラーをUSBの有線で1台だけつなぐ',
          'Steamのライブラリでゲームを右クリック→「プロパティ」→「コントローラー」で、Steam Inputの設定を切り替えて比べる',
        ],
        note: 'Steam Inputの切り替え方は「Steam Inputでコントローラーが反応しない時の設定」で詳しく解説しています。',
      },
      {
        id: 'step-5',
        title: 'デラックスエディションの内容を確認する',
        summary:
          'デラックスエディションには、デジタルアートブック、109曲のデジタルサウンドトラック、通常の戦闘曲をシリーズ過去作の曲に差し替えられる「戦闘BGMパック」、キャラクターの能力を上げる「スーパー成長サポートアイテムセット」が含まれます（公式）。',
        time: '約3分',
        risk: 'low',
        actions: [
          'Steamのストアページの「DLC」欄やライブラリで、デラックスエディションの追加コンテンツがインストールされているか確認する',
          '通常版を買った場合、デラックスエディションの内容は含まれない',
        ],
        note: 'ゲーム内での受け取り方や戦闘BGMの切り替え方は、発売時の公式の案内もあわせて確認してください。',
      },
    ],
    avoid: [
      '起動しないからといって、先にWindowsの再インストールをしない（まずOSとVRAMの条件を確認する）',
      '非公式のパッチや改造ツールで要件を回避しようとしない',
    ],
    cautions: [
      '発売後、Steamの公式のお知らせで不具合の案内は出ていません（2026年10月17日時点）。案内が出た場合は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: '古いノートPCでも動きますか？',
        answer:
          '最低環境はGTX 650 Ti（1GB）・HD 7770（2GB）・Arc A310（4GB）、メモリ4GBと軽く、「低」設定で1080p・60fps、「高」設定でも同じ環境で1080p・60fpsとされています。ただしOSはWindows 11と記載されており、DirectX 12を使うにはVRAM 4GB以上のGPUが必要です。',
      },
      {
        question: 'オリジナル版の見た目で遊べますか？',
        answer:
          'グラフィックと効果音は、モード切り替えでオリジナル版の雰囲気に変えられます（公式）。',
      },
      {
        question: '戦闘のエンカウントをなくせますか？',
        answer:
          'リマスター版では、敵とのエンカウントをOFFにする機能が追加されています。ほかに目的地アイコンの表示や、オート戦闘時の高速モードもあります（公式）。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：テイルズ オブ エターニア リマスター（動作環境・DirectX 12の注記・対応機能）',
        url: 'https://store.steampowered.com/app/3470960/',
      },
      {
        label:
          'Steamニュース（公式）：10月16日発売の発表（発売時刻・デラックスエディション）',
        url: 'https://store.steampowered.com/news/app/3470960',
      },
    ],
    related: [],
    metaDescription:
      'テイルズ オブ エターニア リマスター PC版が起動しない時の対処法。Windows 11の動作環境、DirectX 12に必要なVRAM 4GB以上の条件、ドライバーとファイルの確認、コントローラー、デラックスエディションの内容まで公式情報をもとに解説。発売は日本時間10月16日7時。',
  }),
  make({
    gameSlug: 'phantom-blade-zero',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-11-09',
    seoTitle:
      'Phantom Blade Zero（影の刃零）が起動しない・重い時の対処法【PC版】',
    title:
      'Phantom Blade Zero（ファントムブレード ゼロ）が起動しない・重い時の対処法【PC版】',
    shortTitle: '起動しない・重い',
    targetVersion:
      'Steam版・Version 1.0302256（11月4日のパッチ）・2026年11月9日時点の公式情報',
    symptom:
      'PC版が起動しない、起動直後に落ちる、読み込みが長い、フレームレートが低い・カクつく場合の確認手順です。',
    conclusion:
      '最低環境からSSDへのインストールが必須です。最低環境（GTX 1660 6GB・RX 5500 XT 8GB）の目安は、アップスケーリングを使って1080p・30fpsです。重い時は、アップスケーリングとレイトレーシングの設定を1項目ずつ比べます。アップデートの後に落ちる・カクつく場合は、公式の案内どおりシェーダーキャッシュを削除して起動し直します。公式は、レイトレーシングなしでも見た目の迫力を保つよう調整したと説明しています。',
    description:
      '公式の案内では、配信開始は日本時間2026年10月29日11時（太平洋夏時間10月28日19時）です。Steamストアの日本語表示は10月28日です（9月9日から延期）。容量は約145GBで、予約ダウンロード中は300GB以上の空きが必要と公式が案内しています。発売時には約5GBのデイワンパッチが配信され、予約ダウンロードした人は起動前に適用するよう案内されています。DRMにDenuvoが使われています（Steamストアの表記）。日本語はインターフェース・字幕に対応し、音声は日本語に対応していません。',
    causes: [
      'HDDにインストールしている（SSD必須）',
      'GPUが最低環境（GTX 1660 6GB・RX 5500 XT 8GB）を下回る',
      'アップスケーリングがOFF・レイトレーシングがON',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
    ],
    quickFacts: [
      {
        label: '必須',
        value:
          'SSDへのインストール（最低環境から）／64bitのWindows 10・11／DirectX 12／容量は約145GB（予約ダウンロード中は300GB以上の空きが必要。公式）',
      },
      {
        label: '最低動作環境',
        value:
          'GTX 1660（6GB）・RX 5500 XT（8GB）／Core i7-8700K・Ryzen 5 3600／メモリ16GB（1080p・30fps、アップスケーリング使用）',
      },
      {
        label: '推奨動作環境',
        value:
          'RTX 3060 Ti（8GB）・RX 6700 XT（12GB）／Core i5-10600K・Ryzen 5 5600X／メモリ16GB（1440p・60fps、アップスケーリング使用）',
      },
      {
        label: 'レイトレーシング',
        value:
          '必須ではない。なしでも見た目を保つよう調整したと公式が説明（6月の公式レター）',
      },
      {
        label: '日本語',
        value:
          'インターフェース・字幕は対応。音声は非対応（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '読み込みが長い・途中で止まる',
        cause: 'HDDにインストールしている',
        stepId: 'step-1',
      },
      {
        symptom: '古いGPUで起動しない・極端に重い',
        cause: '最低環境を下回る',
        stepId: 'step-2',
      },
      {
        symptom: 'フレームレートが低い・カクつく',
        cause: 'アップスケーリング・レイトレーシングの設定',
        stepId: 'step-3',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'SSDにインストールされているか確認する',
        summary:
          'Steamストアの動作環境には、最低・推奨とも「SSD installation required（SSDへのインストールが必須）」と書かれています。容量は約145GBで、予約ダウンロード中は300GB以上の空きを用意するよう公式が案内しています。',
        time: '約5分',
        risk: 'low',
        actions: [
          'Steamの「設定」→「ストレージ」で、ゲームが入っているドライブを確認する',
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」で、そのドライブの種類（SSD／HDD）を確認する',
          'HDDに入っている場合は、ストレージ画面でゲームを選び「移動」からSSDのドライブへ移す',
        ],
      },
      {
        id: 'step-2',
        title: 'GPUが最低環境を満たすか確認する',
        summary:
          '最低環境はGTX 1660（6GB）・RX 5500 XT（8GB）で、目安はアップスケーリング使用で1080p・30fpsです。',
        time: '約3分',
        risk: 'low',
        actions: [
          'タスクマネージャーの「パフォーマンス」→「GPU」で、GPUの名前と「専用GPUメモリ」を確認する',
          'メモリ（RAM）が16GB以上あるか確認する',
          'CPUは最低環境でCore i7-8700K・Ryzen 5 3600',
        ],
      },
      {
        id: 'step-3',
        title: 'アップスケーリングをONにし、レイトレーシングを切る',
        summary:
          '最低・推奨の目安はどちらもアップスケーリングを使った場合の数値です。レイトレーシングは見た目を上げる機能で、なくても遊べるよう調整されていると公式は説明しています。11月4日のパッチ（Version 1.0302256）から、レイトレーシング用のシェーダーは起動時に既定でコンパイルされなくなり、起動が大きく短くなりました。',
        time: '約5分',
        risk: 'low',
        actions: [
          'ゲームのグラフィック設定でアップスケーリング（DLSS・FSRなど、表示される項目）をONにする',
          'レイトレーシングをOFFにして、フレームレートを比べる。あとでONにした場合は、次に起動し直した時にレイトレーシング用のシェーダーが別にコンパイルされる（公式）',
          '解像度を1080pにして、最低環境の目安（30fps）が出るか確かめる',
        ],
        note: 'レイトレーシングをOFFにしていた人は、11月4日のパッチを適用した後の最初の起動で、シェーダーの再コンパイルが一度だけ行われます（公式。短時間で終わると案内）。',
      },
      {
        id: 'step-4',
        title:
          'GPUドライバーとデイワンパッチを確認し、ゲームファイルを確認する',
        summary:
          '起動直後に落ちる・動作が不安定な場合に確認します。公式は、NVIDIAの最新ドライバー621.01で動作が不安定になる場合があるとして、617.42を推奨しています（NVIDIAの次のドライバーが出るまで）。',
        time: '約15分',
        risk: 'low',
        actions: [
          'NVIDIAのGPUで621.01など617.42より新しいドライバーを入れている場合は、公式の推奨どおり617.42に戻し、インストール時に「クリーンインストール」を選ぶ。AMD・IntelはAMD Software: Adrenalin Edition・Intelの公式サイトで最新のドライバーにする',
          '予約ダウンロードした場合は、起動前に約5GBのデイワンパッチがダウンロード・適用されたか、Steamのダウンロード画面で確認する。そのうえで' +
            steamVerify.replace('Steam：', ''),
          'アップデートの後に落ちる・カクつく場合は、Steamのライブラリで右クリック→「管理」→「ローカルファイルを閲覧」→「PBZ\\ProjectPBZ\\Saved\\Cache」フォルダの中のファイルを削除して起動し直す（公式の案内。シェーダーはすぐ再コンパイルされる）。MODを入れている場合は外す。オーバーレイや録画・FPS表示ツールもオフにして比べる',
        ],
      },
    ],
    avoid: [
      'HDDのまま設定を下げ続けない（SSD必須の要件を先に満たす）',
      'DRMのファイルを書き換える非公式ツールを使わない',
    ],
    cautions: [
      'NVIDIAのドライバー617.42の推奨は、NVIDIAの次のドライバーが出るまでの公式の案内です（10月30日確認）。新しいドライバーが出たら、公式のお知らせで推奨が変わっていないか確認してください。',
    ],
    faqs: [
      {
        question: 'GTX 1660で遊べますか？',
        answer:
          '最低環境に含まれます。目安はアップスケーリングを使って1080p・30fpsです。SSDへのインストールも必要です。',
      },
      {
        question: 'Windows 10で遊べますか？',
        answer: 'Steamストアの動作環境は「Windows 10/11（64bit必須）」です。',
      },
      {
        question: '発売日はいつですか？',
        answer:
          '公式のお知らせでは、配信開始は太平洋夏時間の2026年10月28日19時、日本時間では10月29日11時です。Steamストアの日本語表示は10月28日です。当初の9月9日から延期されました。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'フルコントローラーサポートで、ゲームパッドが推奨されています。DUALSHOCK・DualSenseにも対応しています（Steamストアの表記）。Bluetoothで接続したコントローラーで起きていたカクつきは、11月4日のパッチで軽減されました。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：Phantom Blade Zero（動作環境・SSD必須・対応言語・DRM）',
        url: 'https://store.steampowered.com/app/4115450/',
      },
      {
        label:
          'Steamニュース（公式）：Patch Notes (Version 1.0302256)（シェーダー・Bluetooth・シェーダーキャッシュの削除）、Reason and Madness（デイワンパッチ・NVIDIAドライバー617.42の推奨）、Ready your blade!（配信開始時刻・容量）',
        url: 'https://store.steampowered.com/news/app/4115450',
      },
    ],
    related: [],
    metaDescription:
      'Phantom Blade Zero（影の刃零）PC版が起動しない・重い時の対処法。最低環境から必須のSSD、GTX 1660・RX 5500 XTの最低環境（1080p・30fps）、アップスケーリングとレイトレーシングの設定、ドライバーの確認まで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'dragon-quest-monsters-4',
    slug: 'demo-transfer',
    category: 'save',
    checkedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    seoTitle:
      'DQM4（ドラクエモンスターズ4）体験版の引き継ぎ方法と注意点【PC・Steam版】',
    title:
      'ドラゴンクエストモンスターズ4 体験版の引き継ぎ方法｜特典が受け取れない時の確認【PC・Steam版】',
    shortTitle: '体験版の引き継ぎ・特典',
    targetVersion: 'Steam版・体験版・2026年12月4日時点の公式情報',
    symptom:
      '体験版で仲間にしたモンスターを製品版に連れていきたい、体験版のプレイ特典や早期購入特典が受け取れない、PC版が起動しない場合の確認手順です。',
    conclusion:
      '体験版のパーティとスタンバイにいるモンスター（最大8体）を製品版に引き継げます。条件は、製品版を遊ぶPCに同じアカウントで作った体験版のセーブデータがあることと、製品版のタイトル画面で「体験版を引き継ぐ」を選ぶことです（公式サイト）。引き継いだモンスターはレベル1・初期スキルで「預かり所」に送られます。アイテムとゴールドは引き継げません。',
    description:
      'Steam版の発売日は、日本の公式サイトで2026年12月4日（金）と案内されています。Steamストアの表記は12月3日です。無料の体験版では、最初の「カレキ地方」をクリアするまで遊べます（公式）。',
    causes: [
      '製品版のタイトル画面で「体験版を引き継ぐ」以外を選んで始めている',
      '製品版を遊ぶPCに体験版のセーブデータがない（別のPC・削除済み）',
      '体験版と製品版で別のアカウントを使っている',
      'まだ「預かり所」を開放するところまで進んでいない',
      'Windows 11ではない・GPUのVRAMが6GB未満',
    ],
    quickFacts: [
      {
        label: '引き継げるもの',
        value:
          'パーティとスタンバイのモンスター（最大8体）＋体験版プレイ特典「冒険の続きセット」',
      },
      {
        label: '引き継げないもの',
        value: 'アイテム、ゴールド（モンスターはレベル1・初期スキルになる）',
      },
      {
        label: '引き継ぎの条件',
        value:
          '同じPCに同じアカウントの体験版セーブがある／製品版のタイトル画面で「体験版を引き継ぐ」を選ぶ／同じプラットフォーム間のみ',
      },
      {
        label: '発売日',
        value:
          'Steam版は2026年12月4日（金）（日本の公式サイト）。Steamストアの表記は12月3日',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 11／GTX 1660・RX 470・RX 5500 XT・Arc A380（VRAM 6GB以上）／メモリ8GB／40GB',
      },
    ],
    diagnosis: [
      {
        symptom: '体験版のモンスターが製品版にいない',
        cause: '「体験版を引き継ぐ」を選んでいない・預かり所が未開放',
        stepId: 'step-2',
      },
      {
        symptom: '別のPCで製品版を遊ぶ',
        cause: '体験版のセーブデータがそのPCにない',
        stepId: 'step-3',
      },
      {
        symptom: '体験版プレイ特典・早期購入特典が見当たらない',
        cause: '受け取り場所・購入条件',
        stepId: 'step-4',
      },
      {
        symptom: '製品版が起動しない',
        cause: 'Windows 11・VRAM 6GBの条件',
        stepId: 'step-5',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: '体験版でモンスターをパーティかスタンバイに入れる',
        summary:
          '製品版に引き継げるのは、体験版のセーブデータでパーティとスタンバイにいるモンスター（最大8体）だけです。体験版で仲間にできるのはGランクとFランクのモンスターです。',
        time: '約5分',
        risk: 'low',
        actions: [
          '引き継ぎたいモンスターを、パーティかスタンバイに入れてからセーブする',
          '体験版のセーブデータは、製品版で引き継ぎを確認するまで消さない（体験版もアンインストールしない）',
        ],
      },
      {
        id: 'step-2',
        title: '製品版のタイトル画面で「体験版を引き継ぐ」を選ぶ',
        summary:
          '体験版のモンスターとプレイ特典を受け取るには、製品版のタイトル画面で必ず「体験版を引き継ぐ」を選びます（公式サイト）。引き継いだモンスターは「預かり所」に送られます。',
        time: '進行状況による',
        risk: 'low',
        actions: [
          '製品版を起動し、タイトル画面で「体験版を引き継ぐ」を選ぶ',
          '「預かり所」が開放されるところまでストーリーを進める',
          '預かり所で、引き継いだモンスター（レベル1・初期スキル）をパーティに加える',
        ],
      },
      {
        id: 'step-3',
        title: '体験版と製品版を同じPC・同じアカウントで遊ぶ',
        summary:
          '製品版を遊ぶPCの中に、同じアカウントで作った体験版のセーブデータがあることが条件です（公式）。体験版から製品版への引き継ぎは、同じプラットフォーム間だけです。',
        time: '約5分',
        risk: 'low',
        actions: [
          '体験版を遊んだのと同じSteamアカウントで製品版を起動する',
          '別のPCで製品版を遊ぶ場合は、そのPCにも体験版をインストールし、体験版のセーブデータがあるか確認する。体験版はSteamクラウドに対応している（Steamストアの表記）',
          'Steamのライブラリで体験版を右クリック→「プロパティ」→「一般」で、Steamクラウドへの保存が有効か確認する',
        ],
      },
      {
        id: 'step-4',
        title: '特典は「追加コンテンツ確認」から受け取る',
        summary:
          '早期購入特典とダウンロード版購入特典は、ゲーム内のメニュー画面にある「追加コンテンツ確認」から受け取ります（Steamストアの記載）。',
        time: '約3分',
        risk: 'low',
        actions: [
          'メニュー画面の「追加コンテンツ確認」を開く',
          '早期購入特典「冒険スタートダッシュセット」は、2027年1月6日 1:59（日本時間）までの購入が条件',
          'ダウンロード版購入特典は「もりもりおにくセット」。体験版プレイ特典は「冒険の続きセット」（力と素早さのゆびわ・元気玉・くんせいにく）',
        ],
        note: '体験版の中では、各種特典などのプレゼントは受け取れません（公式）。',
      },
      {
        id: 'step-5',
        title: 'Windows 11とVRAM 6GB以上を確認する',
        summary:
          'Steamストアの動作環境は、最低・推奨ともWindows 11で、最低環境でVRAM 6GB以上、推奨環境で8GB以上と記載されています。',
        time: '約3分',
        risk: 'low',
        actions: [
          winver,
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」→「GPU」で、「専用GPUメモリ」が6GB以上か確認する',
          driverUpdate,
        ],
        note: '体験版で自分のPCの動作を比較できます。ただし、これは体験版での確認であり、発売前の製品版全体の性能や引き継ぎ成功を検証した結果ではありません。',
      },
    ],
    avoid: [
      '製品版で引き継ぎを確認する前に、体験版のセーブデータを消したり、体験版をアンインストールしたりしない',
      '製品版を「体験版を引き継ぐ」以外で始めない（体験版のモンスターとプレイ特典は「体験版を引き継ぐ」で受け取る）',
      'マスターズ版と単品の追加コンテンツを重複して買わない（公式の注意）',
    ],
    cautions: [
      '体験版と製品版は一部の仕様が異なる場合があると、公式は案内しています。発売後の公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: '体験版はどこまで遊べますか？',
        answer:
          '主人公たちが最初にたどり着く「カレキ地方」をクリアするまでの物語を遊べます。モンスターのスカウト・育成・配合もできますが、仲間にできるのはGランクとFランクのモンスターだけです（公式）。',
      },
      {
        question: '体験版のレベルや持ち物も引き継げますか？',
        answer:
          '引き継げません。モンスターはレベル1・初期スキルの状態で預かり所に送られ、アイテムとゴールドは引き継げません（公式）。',
      },
      {
        question: 'アーリーアクセスはいつからですか？',
        answer:
          'マスターズ版に48時間のアーリーアクセス権が付き、日本時間2026年12月2日2:00の開始を予定しています（Steamストアの記載）。',
      },
      {
        question: 'コントローラーは使えますか？',
        answer:
          'Steamストアの表記は「部分的コントローラーサポート」で、ゲームパッドが推奨されています。DUALSHOCK・DualSenseに対応し、キーボードだけでも遊べます。',
      },
      {
        question: 'オンライン対戦はできますか？',
        answer:
          'オンライン対戦・オンライン協力プレイに対応し、クロスプラットフォームでのマルチプレイにも対応しています（Steamストアの表記）。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：ドラゴンクエストモンスターズ4 枯れ木の国のビアンカ・フローラ（動作環境・特典・マスターズ版）',
        url: 'https://store.steampowered.com/app/3681610/',
      },
      {
        label: 'Steamストア：体験版（引き継ぎの条件・プレイ特典）',
        url: 'https://store.steampowered.com/app/4445890/',
      },
      {
        label: 'Steamニュース（公式）：体験版の配信と引き継ぎ',
        url: 'https://store.steampowered.com/news/app/3681610',
      },
      {
        label:
          'ドラゴンクエスト公式サイト：無料体験版（「体験版を引き継ぐ」・引き継ぎの条件・冒険の続きセット）',
        url: 'https://www.dragonquest.jp/news/detail/4277/',
      },
      {
        label: 'ドラゴンクエスト公式サイト：発売のお知らせ（Steam版は12月4日）',
        url: 'https://www.dragonquest.jp/news/detail/4314/',
      },
    ],
    related: [],
    metaDescription:
      'ドラクエモンスターズ4（DQM4）体験版の引き継ぎ方法。製品版に連れていけるのはパーティとスタンバイのモンスター最大8体、タイトル画面で「体験版を引き継ぐ」を選ぶ、同じPC・同じアカウントが条件。引き継げないもの、特典の受け取り場所、Windows 11・VRAM 6GBの動作環境まで解説。',
  }),
  make({
    gameSlug: 'football-manager-27',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-11-11',
    updatedAt: '2026-11-11',
    seoTitle:
      'FM27が起動しない時の対処法｜無料ローンチプレビューとDenuvoの認証制限【PC版】',
    title:
      'Football Manager 27（FM27）が起動しない時の対処法｜無料ローンチプレビューの期間・引き継ぎとDenuvoの認証制限【PC版】',
    shortTitle: '起動しない・起動時クラッシュ',
    targetVersion:
      'PC版・2026年11月11日時点のSEGA公式サポート（Steam / Epic / Microsoft Store）',
    symptom:
      'FM27の正式発売後に、起動直後でクラッシュする、黒画面やフリーズで進まない、Steam版で通常ビルドだけ起動できない場合の確認手順です。発売前のローンチプレビュー情報より、現在のSEGA公式サポートを優先して確認します。',
    conclusion:
      '起動時クラッシュでは、まずSEGA公式が案内する「--purge_settings」でゲーム設定を初期化して起動を比較します。Steam版で改善しない場合は、起動時クラッシュ向けに用意された公式のprivate_betaを一時的に試せます。private_betaはSteam限定で、製品版へ戻す手順も公式に案内されています。',
    description:
      '2026年11月10日の正式発売後に確認できるSEGA公式の起動時クラッシュ対策を中心に整理します。Steam・Epic・Microsoft Storeでは「--purge_settings」で設定をリセットできます。Steam版には、起動時クラッシュ向けの一時的なprivate_betaも用意されています。',
    causes: [
      'ゲーム設定・キャッシュが起動時に問題を起こしている',
      'Steam製品版で起動時クラッシュが発生し、private_beta側の修正が必要',
      'カスタムグラフィックやエディターファイル、常駐ツールの干渉',
      'ゲームファイルの破損・GPUドライバーが古い',
      'PCが最低動作環境を満たしていない',
      '同日に多数のPCで認証し、Denuvoのマシン認証制限に達している',
    ],
    quickFacts: [
      {
        label: '正式発売',
        value: '2026年11月10日（Steamストア・公式案内）',
      },
      {
        label: '起動時クラッシュの最初の確認',
        value: '--purge_settings でゲーム設定をリセットして再起動',
        copy: true,
      },
      {
        label: 'Steam限定の暫定対策',
        value:
          '「ゲームのバージョンとベータ」でコード gYN3Rk34n4P72myv を入力し private_beta を選択',
        copy: true,
      },
      {
        label: 'private_betaの対象',
        value:
          '起動時クラッシュの一時的な修正。Epic / Microsoft Storeでは利用不可',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 10/11（最新更新）／Core i3-530・FX-4100（SSE4.2・SSSE3必須）／GTX 960・R9 380・Intel HD 530／メモリ6GB／20GB',
      },
    ],
    diagnosis: [
      {
        symptom: '起動直後にクラッシュする',
        cause: '設定・キャッシュの問題',
        stepId: 'step-1',
      },
      {
        symptom: 'Steam版だけ起動時クラッシュが続く',
        cause: '公式private_betaで修正対象か確認',
        stepId: 'step-2',
      },
      {
        symptom: '黒画面・フリーズ・別の場面でも落ちる',
        cause: 'ファイル・ドライバー・追加データの干渉',
        stepId: 'step-3',
      },
      {
        symptom: '古いPC・複数PC利用で起動できない',
        cause: '動作環境または認証制限',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: '「--purge_settings」でFM27の設定をリセットして起動する',
        summary:
          'SEGA公式が、起動時クラッシュで最初に案内している設定リセットです。',
        time: '約3分',
        risk: 'low',
        actions: [
          'Steam版はライブラリでFootball Manager 27を右クリック→「プロパティ」→「一般」→「起動オプション」を開く',
          '起動オプションに「--purge_settings」と入力し、プロパティを閉じてFM27を起動する',
          'Epic版はランチャーの設定でFootball Manager 27の「追加のコマンドライン引数」を有効にし、「--purge_settings」を入力する',
          'Microsoft Store版はSEGA公式サポートの手順を確認し、ショートカットの起動引数として「--purge_settings」を付けて比較する。WindowsAppsの権限をむやみに変更しない',
        ],
        note:
          '改善したかを確認したら、同じ起動引数を何度も追加しないでください。ストアごとの正式手順は下のSEGA公式「Crashes」を参照してください。',
      },
      {
        id: 'step-2',
        title: 'Steam版は公式のprivate_betaで起動時クラッシュを比較する',
        summary:
          'SEGAが起動時クラッシュの一時的な修正として用意したSteam限定のベータトラックです。',
        time: '約5〜15分（ダウンロード時間を除く）',
        risk: 'low',
        actions: [
          'SteamライブラリでFootball Manager 27を右クリック→「プロパティ」→「ゲームのバージョンとベータ」を開く',
          'ベータ用コード「gYN3Rk34n4P72myv」を入力する',
          '「ベータへの参加」で「private_beta」を選び、ダウンロード完了後にライブラリ上のFM27がBeta表示になっていることを確認して起動する',
          '製品版へ戻す時は同じ画面の「ベータへの参加」を「なし」に戻し、自動更新を完了させる',
        ],
        note:
          'private_betaはSteam限定です。SEGAは、製品版がベータと同じゲームバージョンへ更新された後なら、ベータ側で進めたセーブを製品版でも使えると案内しています。',
      },
      {
        id: 'step-3',
        title: '追加データを外し、ゲームファイルとGPUドライバーを確認する',
        summary:
          '設定リセットやprivate_betaで直らない場合は、一般的なクラッシュ要因を一つずつ切り分けます。',
        time: '約15〜30分',
        risk: 'low',
        actions: [
          'カスタムグラフィックやエディターファイルを追加している場合は、削除ではなく別フォルダへ退避して起動を比較する',
          steamVerify,
          driverUpdate,
          'Discord・Steamなどのオーバーレイ、録画・FPS表示ツールを一時停止し、FM27だけを起動して比較する',
        ],
        note:
          'セーブや唯一のカスタムデータを削除して試さず、戻せる形で退避してください。',
      },
      {
        id: 'step-4',
        title: '動作環境とDenuvoのマシン認証制限を確認する',
        summary:
          '古いPCや同日に複数のPCで起動したケースを切り分けます。',
        time: '約5分',
        risk: 'low',
        actions: [
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」でCPU・GPU・メモリを確認し、Steamストアの最低環境と比較する',
          'CPUのメーカー公式仕様でSSE4.2・SSSE3対応を確認し、「設定」→「Windows Update」で保留中の更新を適用する',
          '同じ日に多数のPCで起動していないか確認する。SteamストアにはDenuvo Anti-tamperと「5 a day マシン認証制限」が表記されている',
          'まだ落ちる場合は、発生時刻・操作・エラー全文を控え、クラッシュダンプやセーブをSEGA / Sports Interactiveのサポートへ案内に沿って提出する',
        ],
      },
    ],
    avoid: [
      'Denuvoを回避する非公式ツールや改変ファイルを使わない',
      'クラッシュ調査のためにセーブや唯一のカスタムデータを削除しない',
      'private_betaのコードや手順を非公式サイトの別コードへ置き換えない',
      'Microsoft Store版でWindowsAppsの所有権変更を安易に行わない',
    ],
    cautions: [
      'private_betaはSteam版の起動時クラッシュ向けの一時的な修正です。すべてのクラッシュや黒画面が同じ原因だとは断定できません。',
      '公式サポートの内容は更新される場合があります。private_betaを使う時は、SEGA公式ページの最新手順も確認してください。',
    ],
    faqs: [
      {
        question: 'FM27が起動直後に落ちる時、最初に何をすればいいですか？',
        answer:
          'SEGA公式は、まず「--purge_settings」を付けてゲーム設定をリセットして起動する手順を案内しています。Steam版で続く場合は、起動時クラッシュ向けのprivate_betaも確認できます。',
      },
      {
        question: 'private_betaはEpicやMicrosoft Storeでも使えますか？',
        answer:
          'いいえ。SEGA公式はprivate_betaをSteam限定と案内しています。Epic・Microsoft Storeでは「--purge_settings」など各ストア向けのクラッシュ手順を先に確認してください。',
      },
      {
        question: 'private_betaで進めたセーブは製品版へ戻せますか？',
        answer:
          'SEGA公式は、製品版がprivate_betaと同じゲームバージョンへ更新された後なら、ベータ側で進めたセーブを製品版でも使えると案内しています。',
      },
      {
        question: 'FM23〜FM26のセーブはprivate_betaでも読み込めますか？',
        answer:
          'はい。SEGA公式のprivate_beta FAQでは、FM23〜FM26のセーブをベータ版で読み込めると案内しています。',
      },
    ],
    sources: [
      {
        label: 'SEGA公式サポート：FM27のクラッシュ（--purge_settings）',
        url: 'https://support.sega.com/hc/en-gb/articles/52324927829777-Crashes',
      },
      {
        label: 'SEGA公式サポート：FM27 Steam private_betaの使い方',
        url: 'https://support.sega.com/hc/ja/articles/40670358368273-Football-Manager-27-Steam%E3%83%97%E3%83%A9%E3%82%A4%E3%83%99%E3%83%BC%E3%83%88%E3%83%99%E3%83%BC%E3%82%BF%E3%83%88%E3%83%A9%E3%83%83%E3%82%AF%E3%81%AE%E4%BD%BF%E7%94%A8%E6%96%B9%E6%B3%95',
      },
      {
        label: 'Steamストア：Football Manager 27（動作環境・DRM）',
        url: 'https://store.steampowered.com/app/4530370/',
      },
      {
        label: 'SEGA公式サポート：Football Managerのクラッシュ全般',
        url: 'https://support.sega.com/hc/en-us/articles/29677936724369-What-should-I-do-if-I-encounter-a-crash-when-launching-or-playing-Football-Manager',
      },
    ],
    related: [],
    metaDescription:
      'FM27が起動時にクラッシュする時の確認手順。SEGA公式の--purge_settingsによる設定リセット、Steam限定private_beta、ゲームファイル確認、GPUドライバー、Denuvo認証制限を順番に解説します。',
  }),
  make({
    gameSlug: 'where-the-seeds-fall',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-10-25',
    seoTitle:
      '崩落の国が起動しない時の対処法｜Windows 11・SSD必須と体験版【PC版】',
    title:
      '崩落の国（Where the Seeds Fall）が起動しない・体験版が動かない時の対処法｜Windows 11とSSDが必須【PC版】',
    shortTitle: '起動しない・体験版',
    targetVersion: 'Steam版・体験版・2026年10月25日時点の公式情報（発売前）',
    symptom:
      'PC版・体験版が起動しない、起動直後に落ちる、読み込みが長い、重い場合の確認手順です。',
    conclusion:
      '最低動作環境からWindows 11とSSDへのインストールが必須です（Steamストアの表記）。起動しない時は、まずWindowsのバージョンとインストール先のドライブを確認します。最低環境のGPUはGTX 1660（6GB）・RX 6600（8GB）、メモリは16GBです。',
    description:
      'Cygamesの新ブランド「CygamesEdge」の第1作で、Steamストアの日本語表示では2026年11月5日発売です。体験版は配信中で、公式によると最初からすべてのアクションが使える高難度の区間で、ストーリー要素はなく15〜30分ほどで遊べます。日本語に対応しています。 体験版と未発売の製品版を区別してください。製品版の修復を実機検証した記事ではなく、製品版の操作は配信開始後に公式案内と照合します。',
    causes: [
      'Windows 10を使っている（最低環境からWindows 11）',
      'HDDにインストールしている（SSD必須）',
      'GPUが最低環境（GTX 1660 6GB・RX 6600 8GB）を下回る',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
    ],
    quickFacts: [
      { label: '発売日', value: '2026年11月5日（Steamストアの表記）' },
      {
        label: '必須',
        value: 'Windows 11／SSDへのインストール（最低環境から）',
      },
      {
        label: '最低動作環境',
        value:
          'Core i5-10400・Ryzen 5 5500／GTX 1660（6GB）・RX 6600（8GB）／メモリ16GB／DirectX 12／5GB',
      },
      {
        label: '推奨動作環境',
        value:
          'Core i5-12400・Ryzen 5 5600／RTX 3060（8GB）・RX 6700 XT／メモリ16GB',
      },
      {
        label: '体験版',
        value:
          '配信中。すべてのアクションが使える区間で、ストーリー要素なし・15〜30分程度（公式）',
      },
    ],
    diagnosis: [
      {
        symptom: '起動しない・すぐ終了する',
        cause: 'Windows 11ではない',
        stepId: 'step-1',
      },
      {
        symptom: '読み込みが長い・途中で止まる',
        cause: 'HDDにインストールしている',
        stepId: 'step-2',
      },
      {
        symptom: '古いGPUで起動しない・極端に重い',
        cause: '最低環境を下回る',
        stepId: 'step-3',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Windows 11か確認する',
        summary:
          'Steamストアの動作環境は、最低・推奨ともWindows 11です。Windows 10は動作環境に含まれていません。',
        time: '約2分',
        risk: 'low',
        actions: [
          winver,
          '「Windows 10」と表示された場合は動作環境の対象外。PCがWindows 11に対応しているかは、Microsoftの「PC正常性チェック」アプリで確認できる',
        ],
      },
      {
        id: 'step-2',
        title: 'SSDにインストールされているか確認する',
        summary:
          'Steamストアの動作環境には、最低・推奨とも「SSD環境必須」と書かれています。',
        time: '約5分',
        risk: 'low',
        actions: [
          'Steamの「設定」→「ストレージ」で、ゲームが入っているドライブを確認する',
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」で、そのドライブの種類（SSD／HDD）を確認する',
          'HDDに入っている場合は、ストレージ画面でゲームを選び「移動」からSSDのドライブへ移す',
        ],
      },
      {
        id: 'step-3',
        title: 'GPUとメモリが最低環境を満たすか確認する',
        summary:
          '最低環境はGTX 1660（6GB）・RX 6600（8GB）、メモリ16GBです。体験版で動作を確かめてから購入するのが確実です。',
        time: '約3分',
        risk: 'low',
        actions: [
          'タスクマネージャーの「パフォーマンス」→「GPU」で、GPUの名前と「専用GPUメモリ」を確認する',
          'メモリ（RAM）が16GB以上あるか確認する',
          'CPUは最低環境でCore i5-10400・Ryzen 5 5500',
        ],
      },
      {
        id: 'step-4',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
    ],
    avoid: [
      'Windows 10のまま、設定やファイルを書き換えて動かそうとしない（動作環境の対象外）',
      'HDDのまま設定を下げ続けない（SSD必須の要件を先に満たす）',
    ],
    cautions: [
      '発売前の情報です。発売後に公式が案内する不具合や修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: 'Windows 10で遊べますか？',
        answer:
          'Steamストアの動作環境は、最低・推奨ともWindows 11と記載されています。',
      },
      {
        question: '体験版のセーブは製品版に引き継げますか？',
        answer:
          '公式は、体験版を製品版とは別の内容（すべてのアクションが最初から使える区間・ストーリー要素なし）と説明しています。セーブの引き継ぎについての案内は確認できていません（10月25日時点）。',
      },
      {
        question: 'どのくらいで遊び終わりますか？',
        answer:
          '公式によると、メインストーリーは初回のプレイで約3時間です。製品版は体験版より遊びやすい難易度に調整されています。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'フルコントローラーサポートで、ゲームパッドが推奨されています。DUALSHOCK・DualSenseにも対応しています（Steamストアの表記）。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：崩落の国（動作環境・Windows 11・SSD必須・対応言語）',
        url: 'https://store.steampowered.com/app/4139580/',
      },
      {
        label:
          'Steamニュース（公式）：体験版の配信（体験版の内容・プレイ時間・価格）',
        url: 'https://store.steampowered.com/news/app/4139580',
      },
    ],
    related: [],
    metaDescription:
      '崩落の国（Where the Seeds Fall）PC版・体験版が起動しない時の対処法。最低環境から必須のWindows 11とSSD、GTX 1660・RX 6600の最低環境、ドライバーとファイルの確認、体験版の内容まで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'godzilla-destroy-all-monsters-melee',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-10-25',
    seoTitle:
      'ゴジラ DAMM Remasteredが起動しない時の対処法｜DirectX 12とオンライン対戦【PC版】',
    title:
      'Godzilla: Destroy All Monsters Melee Remastered（ゴジラ）が起動しない・オンライン対戦できない時の対処法【PC版】',
    shortTitle: '起動しない・オンライン対戦',
    targetVersion: 'Steam版・体験版・2026年10月25日時点の公式情報（発売前）',
    symptom:
      'PC版・体験版が起動しない、起動直後に落ちる、オンライン対戦につながらない、友達と遊ぶ方法が分からない場合の確認手順です。',
    conclusion:
      '最低動作環境のGPUは「DirectX 12・シェーダーモデル6対応」のGTX 1060（6GB）・RX 580（8GB）で、メモリは16GBです（Steamストアの表記）。起動しない時は、まずGPUとドライバーを確認します。オンラインは1対1のクイックマッチで、ローカルでは最大4人で遊べます（体験版の公式案内）。',
    description:
      'Steamストアの日本語表示では2026年11月3日発売です。体験版は10月27日まで配信されています（公式）。Windows 10（64bit）でも動作環境に含まれ、Windows 11が推奨です。日本語のインターフェース・字幕に対応し、フル音声は英語のみです。',
    causes: [
      'GPUがDirectX 12・シェーダーモデル6に対応していない、または最低環境を下回る',
      'メモリが16GB未満',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
      'オンライン対戦の回線・Steamの状態',
    ],
    quickFacts: [
      { label: '発売日', value: '2026年11月3日（Steamストアの表記）' },
      { label: '体験版', value: '10月27日まで配信（公式）' },
      {
        label: '最低動作環境',
        value:
          'Windows 10（64bit）・Windows 11推奨／Core i5-8400・Ryzen 5 2600／GTX 1060（6GB）・RX 580（8GB）、DirectX 12・シェーダーモデル6対応／メモリ16GB／6GB',
      },
      {
        label: '遊び方',
        value:
          'オンラインは1対1のクイックマッチ、ローカルは最大4人。Remote Play Together対応',
      },
      {
        label: '日本語',
        value:
          'インターフェース・字幕は対応。フル音声は英語のみ（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '起動しない・すぐ落ちる',
        cause: 'GPU・DirectX 12の条件',
        stepId: 'step-1',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-2',
      },
      {
        symptom: 'オンライン対戦につながらない',
        cause: '回線・Steamの状態',
        stepId: 'step-3',
      },
      {
        symptom: '離れた友達と一緒に遊びたい',
        cause: 'Remote Play Togetherの使い方',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'GPUとメモリが最低環境を満たすか確認する',
        summary:
          '最低環境はGTX 1060（6GB）・RX 580（8GB）で、「DirectX 12・シェーダーモデル6対応」と書かれています。メモリは16GBです。',
        time: '約5分',
        risk: 'low',
        actions: [
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」→「GPU」で、GPUの名前と「専用GPUメモリ」を確認する',
          'Windows + R →「dxdiag」と入力し、「ディスプレイ」タブの「機能レベル」に12_0以上が含まれているか見る（DirectX 12対応の目安）',
          'メモリ（RAM）が16GB以上あるか確認する',
        ],
      },
      {
        id: 'step-2',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
      {
        id: 'step-3',
        title: 'オンライン対戦につながらない時は、回線とSteamの状態を確認する',
        summary:
          'オンラインは1対1のクイックマッチです（体験版の公式案内）。つながらない時は、まず自分の回線とSteamの状態を確認します。',
        time: '約10分',
        risk: 'low',
        actions: [
          'ほかのサイトや動画が普通に見られるか確認し、ルーターを再起動する',
          'Steamにログインできているか、Steamのダウンロードや動画配信など回線を多く使うものを止める',
          '公式のお知らせ（Steamニュース）で、メンテナンスや障害の案内が出ていないか確認する',
        ],
      },
      {
        id: 'step-4',
        title: '離れた友達とはRemote Play Togetherで遊ぶ',
        summary:
          'ローカルでは最大4人で遊べ、Steamストアの表記ではRemote Play Togetherに対応しています。',
        time: '約5分',
        risk: 'low',
        actions: [
          '自分がゲームを起動し、Shift + Tabでオーバーレイを開いて、フレンドリストから友達を「Remote Play Together」に招待する',
          '招待された友達はゲームを持っていなくても参加できる（Steamの仕様）',
          '映像や操作が遅れる時は、有線LANで接続する',
        ],
      },
    ],
    avoid: [
      '最低環境を下回るGPUで、ファイルを書き換えて無理に動かそうとしない',
      '公式以外のサイトからドライバーや修正ツールを入れない',
    ],
    cautions: [
      '発売前の情報です。発売後に公式が案内する不具合や修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: 'Windows 10で遊べますか？',
        answer:
          'Steamストアの最低動作環境は「Windows 10 64-bit、Windows 11推奨」です。',
      },
      {
        question: '体験版はいつまで遊べますか？',
        answer:
          '公式の案内では10月27日までです。体験版ではゴジラ・キングギドラ・ガイガンを選べ、オンラインの1対1と最大4人のローカル対戦を試せます。',
      },
      {
        question: '日本語で遊べますか？',
        answer:
          'インターフェースと字幕は日本語に対応しています。フル音声は英語のみです（Steamストアの表記）。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'フルコントローラーサポートで、ゲームパッドが推奨されています（Steamストアの表記）。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：Godzilla: Destroy All Monsters Melee Remastered（動作環境・対応言語・遊び方）',
        url: 'https://store.steampowered.com/app/4251460/',
      },
      {
        label:
          'Steamニュース（公式）：体験版の配信（10月27日まで・オンライン1対1）',
        url: 'https://store.steampowered.com/news/app/4251460',
      },
      {
        label: 'Steam：Remote Play Together（招待のしかた）',
        url: 'https://store.steampowered.com/remoteplay',
      },
    ],
    related: [],
    metaDescription:
      'Godzilla: Destroy All Monsters Melee Remastered（ゴジラ）PC版・体験版が起動しない・オンライン対戦できない時の対処法。DirectX 12・シェーダーモデル6対応のGTX 1060・RX 580の最低環境、ドライバーとファイルの確認、オンライン1対1とRemote Play Togetherまで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'path-of-exile-2',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-12-04',
    seoTitle:
      'Path of Exile 2（PoE2）が起動しない・落ちる時の対処法【PC版】',
    title:
      'Path of Exile 2（PoE2）正式リリース（1.0）で起動しない・落ちる・接続できない時の対処法【PC版】',
    shortTitle: '起動しない・落ちる・接続',
    targetVersion:
      'Steam版・正式リリース（1.0）前・2026年12月4日時点の公式情報（発売前）',
    symptom:
      '正式リリース（1.0）で起動しない、起動直後に落ちる、読み込みが長い、サーバーに接続できない場合の確認手順です。',
    conclusion:
      '最低動作環境では「VRAM 3GB以上のGPUが必須」と書かれています（Steamストアの表記）。起動しない・落ちる時は、まずGPUのVRAMと空き容量（100GB）を確認し、次にドライバーとゲームファイルを確認します。オンライン専用のため、接続できない時は回線と公式のお知らせを確認します。',
    description:
      'Grinding Gear Gamesは、Path of Exile 2を太平洋時間2026年12月11日に正式リリース（1.0）すると発表しました。1.0では基本プレイ無料になり、Act 5・6を加えた全6章のキャンペーン、新クラスのシャドウとデュエリスト、新チャレンジリーグ「Conquerors of Wraeclast」が追加されます（11月6日の公式のお知らせ）。日本語のテキストに対応し、フル音声は英語のみです。日本時間での開始時刻は、公式のお知らせで確認してください。',
    causes: [
      'GPUのVRAMが3GB未満、または最低環境（GTX 960・RX 470）を下回る',
      'ストレージの空きが100GBに足りない・HDDで読み込みが長い（SSD推奨）',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
      '回線の問題、または公式のメンテナンス・障害（オンライン専用）',
    ],
    quickFacts: [
      {
        label: '正式リリース（1.0）',
        value:
          '太平洋時間2026年12月11日。基本プレイ無料になる（公式のお知らせ）',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 10／4コア2.8GHz／GTX 960・RX 470（VRAM 3GB以上が必須）／メモリ8GB／DirectX 12／100GB',
      },
      {
        label: '推奨動作環境',
        value:
          'Core i5-10500・Ryzen 5 3700X／RTX 2060・Arc A770・RX 5600 XT／メモリ16GB／SSD推奨',
      },
      {
        label: '1.0の主な追加',
        value:
          'Act 5・6（全6章）、新クラスのシャドウ・デュエリスト、新チャレンジリーグ「Conquerors of Wraeclast」',
      },
      {
        label: '日本語',
        value:
          'インターフェース・字幕は対応。フル音声は英語のみ（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '起動しない・すぐ落ちる',
        cause: 'VRAM 3GB未満・GPUが最低環境を下回る',
        stepId: 'step-1',
      },
      {
        symptom: 'インストールできない・読み込みが長い',
        cause: '空き容量不足・HDD',
        stepId: 'step-2',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-3',
      },
      {
        symptom: 'サーバーに接続できない・ログインできない',
        cause: '回線・公式のメンテナンスや障害',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'GPUのVRAMが3GB以上あるか確認する',
        summary:
          '最低環境はGTX 960・RX 470で、追記事項に「VRAM 3GB以上のGPUが必須」と書かれています。DirectX 12にも対応している必要があります。',
        time: '約5分',
        risk: 'low',
        actions: [
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」→「GPU」で、GPUの名前と「専用GPUメモリ」を確認する（共有GPUメモリは含めない）',
          'Windows + R →「dxdiag」と入力し、「ディスプレイ」タブの「機能レベル」に12_0以上が含まれているか見る（DirectX 12対応の目安）',
          'メモリ（RAM）は最低8GB・推奨16GB。CPUは最低で4コア2.8GHz',
        ],
      },
      {
        id: 'step-2',
        title: '空き容量100GBとインストール先を確認する',
        summary:
          '最低・推奨とも100GBの空き容量が必要で、推奨環境ではSSDが勧められています。',
        time: '約5分',
        risk: 'low',
        actions: [
          'エクスプローラーで、インストール先のドライブに100GB以上の空きがあるか確認する',
          'Steamの「設定」→「ストレージ」で、ゲームが入っているドライブを確認する',
          'タスクマネージャーの「パフォーマンス」で、そのドライブの種類（SSD／HDD）を確認する。HDDの場合は、ストレージ画面でゲームを選び「移動」からSSDのドライブへ移す',
        ],
      },
      {
        id: 'step-3',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
      {
        id: 'step-4',
        title: '接続できない時は、回線と公式のお知らせを確認する',
        summary:
          '動作環境にはブロードバンドのインターネット接続が必要と書かれており、オフラインでは遊べません。',
        time: '約10分',
        risk: 'low',
        actions: [
          'ブラウザーでほかのサイトが開けるか、ほかのオンラインゲームにつながるかを確認する',
          'Steamのゲームページの「お知らせ」（公式のSteamニュース）で、メンテナンスや障害の告知が出ていないか確認する',
          'ルーターとPCを再起動してから、もう一度ログインする',
        ],
      },
    ],
    avoid: [
      'VRAM 3GB未満のGPUで、設定ファイルの書き換えなどで動かそうとしない（動作環境の必須条件）',
      '非公式のツールやファイルで起動を早めようとしない',
    ],
    cautions: [
      '正式リリース前の情報です。リリース後に公式が案内する不具合や修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: '正式リリースで無料になりますか？',
        answer:
          'はい。公式のお知らせは「12月11日（太平洋時間）からPath of Exile 2を無料で遊べる」と案内しています。',
      },
      {
        question: '日本語で遊べますか？',
        answer:
          'Steamストアでは、日本語のインターフェース・字幕に対応しています。フル音声は英語のみです。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'Steamストアの表記では、フルコントローラーサポートで、DUALSHOCK・DualSenseに対応しています。',
      },
      {
        question: 'アーリーアクセスのサポーターパックはまだ買えますか？',
        answer:
          '公式は10月22日のお知らせで、アーリーアクセスのサポーターパックが数週間後にストアから外れ、新しいパックに置き換わると案内しています。',
      },
    ],
    sources: [
      {
        label: 'Steamストア：Path of Exile 2（動作環境・VRAM 3GB・対応言語）',
        url: 'https://store.steampowered.com/app/2694490/',
      },
      {
        label:
          'Steamニュース（公式）：正式リリース（12月11日・無料・1.0の追加内容）',
        url: 'https://store.steampowered.com/news/app/2694490',
      },
    ],
    related: [],
    metaDescription:
      'Path of Exile 2（PoE2）正式リリース（1.0）で起動しない・落ちる・接続できない時の対処法。必須のVRAM 3GB、空き容量100GBとSSD、ドライバーとファイルの確認、オンライン接続、12月11日の無料化まで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'edge-of-memories',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-11-15',
    seoTitle:
      'Edge of Memoriesが起動しない時の対処法・動作環境【PC版】',
    title:
      'Edge of Memories（エッジ・オブ・メモリーズ）が起動しない・落ちる時の対処法と動作環境【PC版】',
    shortTitle: '起動しない・動作環境',
    targetVersion: 'Steam版・2026年11月11日時点の公式情報（発売前）',
    symptom:
      'PC版が起動しない、起動直後に落ちる、重い場合の確認手順と、発売日・動作環境・購入特典のまとめです。',
    conclusion:
      '最低動作環境はWindows 10〜11、GTX 1060（6GB）・RX 590（8GB）・Arc A580（8GB）、メモリ12GBです（Steamストアの表記）。起動しない時は、まずGPUとドライバー、次にゲームファイルを確認します。動作環境は「最終版ではなく、発売までに変わる可能性がある」と書かれているため、発売前にもう一度確認してください。',
    description:
      'Edge of Eternityを手がけたMidgar Studioの新作RPGです。11月5日発売の予定でしたが、公式は10月23日に12月3日へ延期すると発表しました。体験版は11月12日にSteamで再配信されました（第1幕を遊べます）。日本語の字幕と音声に対応しています。',
    causes: [
      'GPUが最低環境（GTX 1060 6GB・RX 590・Arc A580）を下回る',
      'メモリが12GB未満',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
    ],
    quickFacts: [
      {
        label: '発売日',
        value: '2026年12月3日（11月5日から延期。公式のお知らせ）',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 10〜11／Core i7-8700K・Ryzen 5 1600X／GTX 1060（6GB）・RX 590（8GB）・Arc A580（8GB）／メモリ12GB／DirectX 12／22GB',
      },
      {
        label: '推奨動作環境',
        value:
          'Windows 11／Core i5-12600K・Ryzen 5 7600／RTX 3070（8GB）・RX 6750 XT（12GB）・Arc B580（12GB）／メモリ16GB',
      },
      {
        label: 'PC版の購入特典',
        value:
          'PCの予約購入はなし。発売から2週間のうちに購入するとLegacy Costume Packが付く（公式）',
      },
      {
        label: '日本語',
        value: 'インターフェース・字幕・音声に対応（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '起動しない・すぐ落ちる',
        cause: 'GPU・メモリが最低環境を下回る',
        stepId: 'step-1',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-2',
      },
      {
        symptom: '重い・カクつく',
        cause: '推奨環境との差',
        stepId: 'step-3',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'GPUとメモリが最低環境を満たすか確認する',
        summary:
          '最低環境はGTX 1060（6GB）・RX 590（8GB）・Arc A580（8GB）、メモリ12GB、DirectX 12です。',
        time: '約5分',
        risk: 'low',
        actions: [
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」→「GPU」で、GPUの名前と「専用GPUメモリ」を確認する',
          'Windows + R →「dxdiag」と入力し、「ディスプレイ」タブの「機能レベル」に12_0以上が含まれているか見る（DirectX 12対応の目安）',
          'メモリ（RAM）が12GB以上、空き容量が22GB以上あるか確認する',
        ],
      },
      {
        id: 'step-2',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
      {
        id: 'step-3',
        title: '重い時は、推奨環境と比べる',
        summary:
          '推奨環境はWindows 11、RTX 3070（8GB）・RX 6750 XT（12GB）・Arc B580（12GB）、メモリ16GBです。',
        time: '約5分',
        risk: 'low',
        actions: [
          winver,
          'GPU・CPU・メモリを推奨環境と比べ、下回る部分があればゲーム内のグラフィック設定を下げて比べる',
          '公式は、モーションブラーのオン・オフなどの設定を製品版に追加したと案内しています。変えた設定は1つずつ比べ、効果がなければ元に戻す',
        ],
      },
    ],
    avoid: [
      '発売前の動作環境だけで判断して、パーツの買い替えを急がない（公式は変更の可能性があると記載）',
    ],
    cautions: [
      '発売前の情報です。動作環境は「最終版ではない」と書かれています。発売後に公式が案内する不具合や修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: '発売日はいつですか？',
        answer:
          '2026年12月3日です。当初は11月5日の予定でしたが、公式は10月23日のお知らせで、年末の大型タイトルが多いことと、使い勝手の改善を加えるために延期すると説明しています。',
      },
      {
        question: '体験版はありますか？',
        answer:
          'あります。11月12日にSteamで再配信されました。内容はSteam Next Festの体験版と同じ第1幕で、敵の強さの調整、コントローラーのボタン割り当ての変更、セーブ完了の通知などが入っています（公式）。製品版を買う前に、自分のPCで動くかを体験版で確かめられます。',
      },
      {
        question: '予約特典はありますか？',
        answer:
          'PC版の予約購入はありません。公式によると、発売から2週間のうちにPCで購入すると、Legacy Costume Pack（Edge of EternityのYsorisとNekarooの衣装）が付きます。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'フルコントローラーサポートで、ゲームパッドが推奨されています。DUALSHOCK・DualSenseにも対応しています（Steamストアの表記）。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：Edge of Memories（動作環境・対応言語・コントローラー）',
        url: 'https://store.steampowered.com/app/2738170/',
      },
      {
        label:
          'Steamニュース（公式）：発売日の延期（12月3日）・体験版の再配信（11月12日）・購入特典',
        url: 'https://store.steampowered.com/news/app/2738170',
      },
    ],
    related: [],
    metaDescription:
      'Edge of Memories（エッジ・オブ・メモリーズ）PC版が起動しない・落ちる時の対処法。GTX 1060・RX 590・メモリ12GBの最低環境、ドライバーとファイルの確認、12月3日への延期、体験版、購入特典まで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'attack-on-titan-3',
    slug: 'save-data-bonus',
    category: 'save',
    checkedAt: '2026-11-14',
    seoTitle:
      '進撃の巨人3 Steam版のセーブ連動特典とアーリーアクセス【PC版】',
    title:
      '進撃の巨人3 Steam版のセーブデータ連動特典が出ない・アーリーアクセスと特典の確認【PC版】',
    shortTitle: 'セーブ連動・特典・先行プレイ',
    targetVersion:
      'Steam版・2026年11月14日時点の公式情報（発売前・PCの動作環境は未発表）',
    symptom:
      '『進撃の巨人2』のセーブデータ連動特典を受け取りたい、Digital Deluxe Editionのアーリーアクセスや予約特典を確認したい、デジタル特典が見つからない場合の確認手順です。',
    conclusion:
      'Steam版でセーブデータ連動特典を受け取るには、同じPCに『進撃の巨人2』または『進撃の巨人2 -Final Battle-』のセーブデータがあり、そのセーブが「最新パッチを適用した状態で保存したもの」である必要があります（公式サイト）。発売前に前作を最新の状態に更新し、一度セーブし直しておくのが確実です。',
    description:
      'コーエーテクモゲームスの公式サイトでは2026年12月10日発売です（Steamストアの表示は12月9日）。Digital Deluxe Editionを事前購入すると、発売の72時間前から先行プレイできます。音声は日本語のみで、テキストは日本語を含む9言語に対応しています。Steam版の動作環境は、11月14日時点でSteamストアに「TBD（未定）」と表示されています。',
    causes: [
      '『進撃の巨人2』のセーブデータが、最新パッチを適用する前に保存したもの',
      '前作のセーブデータが、進撃の巨人3を遊ぶPCとは別のPCにある',
      '通常版を購入している（アーリーアクセスはDigital Deluxe Editionの事前購入だけ）',
      'デジタル特典の受け取り場所がわからない',
    ],
    quickFacts: [
      {
        label: '発売日',
        value: '2026年12月10日（公式サイト。Steamストアの表示は12月9日）',
      },
      {
        label: 'セーブデータ連動特典（Steam版）',
        value:
          '進撃の巨人2／-Final Battle-のセーブデータがあると、前作の主人公と同じ名前の仲間が班員として登場。最新パッチを適用した状態で保存したセーブが必要（公式）',
      },
      {
        label: 'アーリーアクセス',
        value:
          'Digital Deluxe Editionの事前購入で、発売の72時間前から先行プレイ可能（公式）',
      },
      {
        label: '特典',
        value:
          'デジタルプレオーダー特典「自由の翼ピアス」。早期購入特典「自由の翼パーカー」はダウンロード版なら12月23日まで（公式）',
      },
      {
        label: '動作環境',
        value: 'Steamストアでは未定（TBD）。11月14日時点',
      },
      {
        label: '日本語',
        value:
          'テキスト・音声とも日本語に対応。音声は日本語のみ（公式サイト・Steamストア）',
      },
    ],
    diagnosis: [
      {
        symptom: '前作のセーブがあるのに連動特典の仲間が出ない',
        cause: '前作が最新パッチ前のセーブ・別のPC',
        stepId: 'step-1',
      },
      {
        symptom: '発売前なのに先行プレイできない',
        cause: '購入したエディション',
        stepId: 'step-2',
      },
      {
        symptom: 'デラックス版の衣装やアートブックが見つからない',
        cause: '受け取り・使い方の場所',
        stepId: 'step-3',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: '前作のセーブデータを最新の状態で保存し直す',
        summary:
          '公式サイトは、Steam版で連動特典を使う場合は「対象タイトルを最新パッチが適用された状態で保存したセーブデータ」を使うよう案内しています。また、セーブデータが保存されている機種本体で進撃の巨人3を遊ぶ必要があります。',
        time: '約10分',
        risk: 'low',
        actions: [
          'Steamのライブラリで『進撃の巨人2』（または-Final Battle-）を開き、更新が残っていないか確認する（最新の状態にする）',
          '前作を起動し、ゲーム内で一度セーブしてから終了する',
          '前作を別のPCで遊んでいた場合は、進撃の巨人3を遊ぶPCで前作を起動し、セーブデータがそのPCにある状態にする',
          'その後、同じPCで進撃の巨人3を起動する',
        ],
      },
      {
        id: 'step-2',
        title: 'アーリーアクセスの対象か確認する',
        summary:
          '発売の72時間前から遊べるのは、Digital Deluxe Editionを事前購入した場合だけです（Digital Deluxe Edition専用のプレオーダー特典）。',
        time: '約3分',
        risk: 'low',
        actions: [
          'Steamのライブラリやアカウントの購入履歴で、購入したのが「Digital Deluxe Edition」か通常版かを確認する',
          '通常版を持っている場合は、ゲーム本編を含まない「Digital Deluxe Edition アップグレードパック」も販売予定です。ただし公式は、アップグレードパックには72時間のアーリーアクセス権が含まれないと案内しています',
          '通常版とDigital Deluxe Editionを両方買わないよう注意する（公式が重複購入に注意を呼びかけています）',
        ],
      },
      {
        id: 'step-3',
        title: 'Digital Deluxe Editionの特典の場所を確認する',
        summary:
          '公式サイトに、アートブックや衣装の使い方が書かれています。',
        time: '約5分',
        risk: 'low',
        actions: [
          'オフィシャルアートブック：タイトルメニューの「Extra」→「オフィシャルアートブック」で見られる（日本語のみ）',
          'キャラクター衣装：「技巧室」か「自室」の鏡を「調べる」→「仲間の姿を変更する」',
          '兵装パーツは作業台の解禁後、「歴戦兵の遺品」は遺品の解禁後に使えるようになる',
          '兵装強化特別支給品：「技巧室」の「資材調達所」で「話す」→「支給品を受け取る」',
        ],
      },
    ],
    avoid: [
      '前作のセーブデータをネットで配布されているものに置き換えない（公式が案内している方法ではありません）',
      '動作環境が未発表のうちに、パーツの買い替えを急がない',
    ],
    cautions: [
      '発売前の情報です。PCの動作環境や、発売後に公式が案内する不具合・修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: 'PS4版の進撃の巨人2のセーブはSteam版で使えますか？',
        answer:
          '公式サイトは、セーブデータが保存されている機種本体で進撃の巨人3を遊ぶと特典が入手できると説明しています。PS4版のセーブで連動できるのはPS5版で、Steam版で使えるという案内はありません。',
      },
      {
        question: 'PCの推奨スペックは？',
        answer:
          '11月14日時点では、Steamストアの動作環境は最低・推奨とも「TBD（未定）」です。発表され次第、この記事を更新します。',
      },
      {
        question: '早期購入特典はいつまで付きますか？',
        answer:
          '公式サイトによると、ダウンロード版は2026年12月23日まで、早期購入特典（自由の翼パーカー）が付属します。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'Steamストアの表記では、フルコントローラーサポートで、DualSenseにも対応しています。キーボードだけで遊ぶオプションもあります。',
      },
    ],
    sources: [
      {
        label:
          'コーエーテクモゲームス公式サイト：進撃の巨人3（発売日・特典・セーブデータ連動・Digital Deluxe Edition）',
        url: 'https://www.gamecity.ne.jp/shingeki3/jp/',
      },
      {
        label: 'Steamストア：進撃の巨人3（動作環境・対応言語・コントローラー）',
        url: 'https://store.steampowered.com/app/2916700/',
      },
    ],
    related: [],
    metaDescription:
      '進撃の巨人3 Steam版のセーブデータ連動特典が出ない時の確認。前作を最新パッチで保存し直す公式の条件、Digital Deluxe Editionの72時間アーリーアクセス、特典の受け取り場所、動作環境の発表状況を公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'layton-new-world-of-steam',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-11-14',
    seoTitle:
      'レイトン教授と蒸気の新世界 Steam版が起動しない時の対処法',
    title:
      'レイトン教授と蒸気の新世界 Steam版が起動しない・予約特典が受け取れない時の確認【PC版】',
    shortTitle: '起動しない・予約特典',
    targetVersion:
      'Steam版・2026年11月14日時点の公式情報（発売前・CPUやGPUの要件は未発表）',
    symptom:
      'PC版が起動しない、Windows 10で遊べるか知りたい、ダウンロード版の予約特典（デジタルサウンドトラック）が受け取れない場合の確認手順です。',
    conclusion:
      'Steamストアの動作環境は、最低・推奨ともWindows 11（64bit）です。CPU・GPU・メモリは11月14日時点で「TBD（未定）」です。予約特典は、ダウンロード版を2026年12月9日23時59分までに予約すると付き、受け取りにはインターネット接続とSteamのアカウントが必要です（公式サイト）。',
    description:
      'レベルファイブの「レイトン」シリーズ最新作で、公式サイトでは2026年12月10日発売予定です（Steamストアの表示は12月9日）。Steam版の予約は11月12日0時（日本時間）に始まりました。日本語の字幕と音声に対応しています。',
    causes: [
      'Windows 11ではない（最低環境からWindows 11）',
      'GPUドライバーが古い・ゲームファイルの破損',
      'オーバーレイや録画ツールの干渉',
      '予約期限（12月9日23時59分）を過ぎて購入した',
      '特典の受け取り時にインターネットに接続していない',
    ],
    quickFacts: [
      {
        label: '発売日',
        value: '2026年12月10日予定（公式サイト。Steamストアの表示は12月9日）',
      },
      {
        label: '動作環境',
        value:
          '最低・推奨ともWindows 11（64bit）。CPU・GPU・メモリは未定（TBD）。11月14日時点',
      },
      {
        label: 'ダウンロード版の予約特典',
        value:
          'シリーズの楽曲11曲のデジタルサウンドトラック。12月9日23時59分までの予約が対象（公式）',
      },
      { label: '価格', value: '7,920円（税込・公式サイト）' },
      {
        label: '日本語',
        value: 'インターフェース・字幕・音声に対応（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '起動しない・Windows 10で遊べるか不安',
        cause: 'Windows 11ではない',
        stepId: 'step-1',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-2',
      },
      {
        symptom: '予約特典のサウンドトラックが受け取れない',
        cause: '予約期限・インターネット接続',
        stepId: 'step-3',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Windows 11か確認する',
        summary:
          'Steamストアの動作環境は、最低・推奨ともWindows 11（64bit）です。Windows 10は動作環境に含まれていません。',
        time: '約2分',
        risk: 'low',
        actions: [
          winver,
          '「Windows 10」と表示された場合は動作環境の対象外。PCがWindows 11に対応しているかは、Microsoftの「PC正常性チェック」アプリで確認できる',
          'CPU・GPU・メモリの要件は未発表のため、発表後にSteamストアで確認する',
        ],
      },
      {
        id: 'step-2',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動直後に落ちる・黒い画面のまま進まない場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
      {
        id: 'step-3',
        title: '予約特典の条件を確認する',
        summary:
          '公式サイトによると、ダウンロード版の予約特典は「予約期間中に予約した人が、新しくゲームを始めた際に受け取れる」ゲーム内専用のコンテンツです。',
        time: '約5分',
        risk: 'low',
        actions: [
          'Steamの購入履歴で、購入日が2026年12月9日23時59分（日本時間）より前か確認する',
          'インターネットに接続し、Steamにログインした状態でゲームを起動する（受け取りに必要と公式が案内）',
          '新しくゲームを始めたタイミングで受け取れるため、ゲームを始めてから確認する',
        ],
      },
    ],
    avoid: [
      'Windows 10のまま、非公式の方法で動かそうとしない（動作環境の対象外）',
    ],
    cautions: [
      '発売前の情報です。CPU・GPUの要件や、発売後に公式が案内する不具合・修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: 'Windows 10で遊べますか？',
        answer:
          'Steamストアの動作環境は、最低・推奨ともWindows 11（64bit）と記載されています。',
      },
      {
        question: '予約特典の中身は？',
        answer:
          '「レイトン」シリーズの楽曲11曲を収録したデジタルサウンドトラックです（公式サイト）。特典の内容は、後日販売または頒布される可能性があると案内されています。',
      },
      {
        question: 'コントローラーで遊べますか？',
        answer:
          'Steamストアの表記では、フルコントローラーサポートで、DUALSHOCK・DualSenseに対応しています。',
      },
      {
        question: '推奨スペックは？',
        answer:
          '11月14日時点では、OS（Windows 11）以外の要件はSteamストアで「TBD（未定）」です。発表され次第、この記事を更新します。',
      },
    ],
    sources: [
      {
        label:
          'レイトン教授と蒸気の新世界 公式サイト：商品情報（発売日・価格・予約特典の条件）',
        url: 'https://www.layton.jp/jouki/product/',
      },
      {
        label:
          'Steamストア：レイトン教授と蒸気の新世界（動作環境・対応言語・コントローラー）',
        url: 'https://store.steampowered.com/app/3384600/',
      },
    ],
    related: [],
    metaDescription:
      'レイトン教授と蒸気の新世界 Steam版が起動しない・予約特典が受け取れない時の確認。最低環境から必須のWindows 11、ドライバーとファイルの確認、12月9日23時59分までの予約特典の条件を公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'rob-run',
    slug: 'server-connection',
    category: 'server',
    checkedAt: '2026-11-18',
    seoTitle:
      'ROB RUNに接続できない・ラグい時の対処法｜サーバー地域と日本からの遅延【PC版】',
    title:
      'ROB RUN（ロブラン）に接続できない・ログインできない・ラグい時の対処法｜サーバー地域・進行状況・日本語対応【PC版】',
    shortTitle: '接続できない・ラグい',
    targetVersion:
      'Steam版・早期アクセス・11月17日のパッチと公式のお知らせ（2026年11月18日確認）',
    symptom:
      'サーバーに接続できない、ログインできない、ラグい・遅延が大きい、サーバーを変えたい、進行状況が消えた、日本語で遊べるか知りたい場合の確認手順です。',
    conclusion:
      'サーバーはEU（ヨーロッパ）と米国東部の2地域だけで、アジアのサーバーは「早くても今年の年末以降」と公式が答えています。日本からはどちらも遅延が出やすいため、まずSteamの公式のお知らせで障害が出ていないかを確認し、次にサーバー地域を見直します。11月17日のパッチで接続の安定性が改善され、地域を変えても進行状況とバトルパスのポイントが引き継がれるようになりました。',
    description:
      'Kefirが開発する基本プレイ無料のクライムサンドボックスで、2026年11月4日にSteamで早期アクセスが始まりました。公式は、サーバーの不安定、DDoS攻撃、進行状況が消える問題、チーターを主な課題として対応中だと説明しています。11月15日にはEUサーバーでログインできない障害が起き、公式がサーバーを再起動しました。日本語には対応していません（Steamストアの表記）。',
    causes: [
      'サーバー側の障害・メンテナンス（11月15日にEUサーバーでログイン障害）',
      '日本から遠いサーバー（EU・米国東部のみ）を使っている',
      '週ごとのワイプ（サーバーのリセット）を、進行状況が消えたと勘違いしている',
      '自分の回線・ゲームファイルの問題',
      'PCが動作環境（メモリ12GB・GTX 1050 Ti以上）を下回る',
    ],
    quickFacts: [
      {
        label: 'サーバー地域',
        value:
          'EUと米国東部の2地域。アジア・オセアニアは早くても今年の年末以降（11月13日の公式回答）',
      },
      {
        label: '直近の障害',
        value:
          '11月15日：EUサーバーでログインできない・不安定。米国サーバーは影響なし（公式）',
      },
      {
        label: '11月17日のパッチ',
        value:
          '接続の安定性を改善。地域を変えても進行状況とバトルパスのポイントを引き継ぐ。マウスのY軸反転を追加',
      },
      {
        label: 'ワイプ',
        value: '1回のワイプ周期は7日（公式のよくある質問）',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 10以降／Core i5-6600K・Ryzen 5 1600／GTX 1050 Ti・RX 580・Arc A380／メモリ12GB／DirectX 11／20GB',
      },
      {
        label: '日本語',
        value:
          '未対応（英語・ロシア語・フランス語・ドイツ語・スペイン語・ポルトガル語。Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '急に入れない・ログインできない',
        cause: 'サーバー側の障害',
        stepId: 'step-1',
      },
      {
        symptom: 'ラグい・撃ち合いで遅れる',
        cause: '日本から遠いサーバー',
        stepId: 'step-2',
      },
      {
        symptom: 'お金や拠点が消えた',
        cause: '週ごとのワイプ・進行状況の問題',
        stepId: 'step-3',
      },
      {
        symptom: '自分だけつながらない・落ちる',
        cause: '回線・ファイル・PCの性能',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: '公式のお知らせで障害が出ていないか確認する',
        summary:
          '11月15日のEUサーバーの障害のように、サーバー側の問題は自分では直せません。まず公式の告知を確認します。',
        time: '約3分',
        risk: 'low',
        actions: [
          'Steamのライブラリで ROB RUN を選び、「お知らせ」（公式のSteamニュース）に障害やメンテナンスの告知がないか確認する',
          '障害が出ている場合は、復旧の告知が出るまで待つ。11月15日の障害では、EUサーバーだけが影響を受け、米国サーバーは影響がなかった',
        ],
      },
      {
        id: 'step-2',
        title: 'サーバー地域を確認し、必要なら変える',
        summary:
          'サーバーはEUと米国東部の2地域だけです。日本向けのサーバーはなく、公式はアジア・オセアニアの追加は早くても今年の年末以降と回答しています。',
        time: '約10分',
        risk: 'low',
        actions: [
          '今どちらの地域のサーバーで遊んでいるかを確認する',
          'サーバーを変えるには、今は「投降して刑務所に戻る」必要がある（公式。もっと簡単にする予定と案内）',
          '11月17日のパッチ以降は、地域を変えても進行状況とバトルパスのポイントが引き継がれる',
        ],
        note: '日本からはどちらの地域も距離があるため、遅延を完全になくす設定はありません。',
      },
      {
        id: 'step-3',
        title: '進行状況が消えた時は、ワイプの時期を確認する',
        summary:
          '公式によると、ROB RUNはサーバーのワイプ（リセット）が7日ごとにあり、新しいワイプでまた一から始める仕組みです。',
        time: '約5分',
        risk: 'low',
        actions: [
          '消えたのがワイプのタイミングではないか確認する（1回のワイプ周期は7日）',
          '地域を変えた直後なら、11月17日のパッチ以降は進行状況が引き継がれる。古いバージョンのままなら、Steamでゲームを最新の状態に更新する',
          'ワイプと関係なく消えた場合は、公式が「進行状況が消える問題」を対応中の課題に挙げているため、公式Discordなどで報告する',
        ],
      },
      {
        id: 'step-4',
        title: '回線・ゲームファイル・PCの性能を確認する',
        summary:
          '自分だけつながらない・落ちる場合に確認します。動作環境ではブロードバンドのインターネット接続が必要です。',
        time: '約15分',
        risk: 'low',
        actions: [
          'ブラウザーやほかのオンラインゲームがつながるか確認し、ルーターとPCを再起動する',
          steamVerify,
          driverUpdate,
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」で、メモリが12GB以上、GPUが最低環境（GTX 1050 Ti・RX 580・Arc A380）以上か確認する',
        ],
      },
    ],
    avoid: [
      'チートや非公式のツールを使わない（公式はチーターを主な課題として対応中と説明しています）',
      '障害中に何度も再インストールしない（まず公式の告知を確認する）',
    ],
    cautions: [
      '早期アクセスのため、サーバーの構成や仕様は今後変わる可能性があります。最新の情報は公式のお知らせで確認してください。',
    ],
    faqs: [
      {
        question: 'アジア（日本）サーバーはありますか？',
        answer:
          'ありません。サーバーはEUと米国東部の2地域です。公式は11月13日のお知らせで、アジアやオセアニアのサーバーは技術的に検討しているものの、早くても今年の年末以降になると答えています。',
      },
      {
        question: '日本語で遊べますか？',
        answer:
          'Steamストアの表記では、日本語には対応していません。対応言語は英語・ロシア語・フランス語・ドイツ語・スペイン語・ポルトガル語（ブラジル）です。',
      },
      {
        question: '無料で遊べますか？',
        answer:
          'はい。基本プレイ無料の早期アクセスで、アプリ内購入があります（Steamストアの表記）。',
      },
      {
        question: 'パーティーは何人まで組めますか？',
        answer:
          '3人までです。公式は、人数を増やすとプレイヤー同士が偶然出会う機会が減るため、今のところ増やす予定はないと説明しています（11月13日）。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：ROB RUN（動作環境・対応言語・早期アクセス）',
        url: 'https://store.steampowered.com/app/4262460/',
      },
      {
        label:
          'Steamニュース（公式）：EUサーバーの障害（11月15日）・よくある質問（11月13日）・パッチノート（11月17日）・サーバーのスケジュール',
        url: 'https://store.steampowered.com/news/app/4262460',
      },
    ],
    related: [],
    metaDescription:
      'ROB RUN（ロブラン）PC版に接続できない・ログインできない・ラグい時の対処法。EUと米国東部だけのサーバー地域、11月15日のEUサーバー障害、11月17日のパッチ、7日ごとのワイプ、日本語非対応まで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'dawn-of-war-4',
    slug: 'system-requirements',
    category: 'specs',
    checkedAt: '2026-11-23',
    seoTitle:
      'Dawn of War IVの推奨スペック｜Windows 10で動く？【PC版】',
    title:
      'Warhammer 40,000: Dawn of War IV の推奨スペックと起動しない時の確認｜Windows 10・容量125GB・メモリ16GB【PC版】',
    shortTitle: '推奨スペック・Windows 10',
    targetVersion: 'Steam版・2026年11月23日時点の公式情報（発売前）',
    symptom:
      'Windows 10で遊べるか、125GBの容量やメモリ32GBが本当に必要か知りたい、起動しない・重い場合の確認手順です。',
    conclusion:
      'Steamストアの動作環境はWindows 11ですが、公式は「Windows 10でも動く。ただしMicrosoftのサポートが終わったため公式の対応はWindows 11」と説明しています。容量は今は約100GBで、125GBは今後の更新やDLCの分を含めた数字です。メモリは16GBが最低で、32GBは推奨ですが必須ではありません（11月12日の公式のお知らせ）。',
    description:
      'KING Artが開発し、Deep Silverが発売するRTSで、2026年12月3日発売です。Commander Editionを予約購入すると、11月30日から3日早く遊べます。日本語のインターフェース・字幕に対応し、フル音声は英語のみです（Steamストアの表記）。NVIDIA GeForce NOWにも対応すると公式が発表しています。',
    causes: [
      'Windows 10・Linuxで動かしている（動くが公式の対応外）',
      'ストレージの空きが足りない（今は約100GB。動作環境は125GB）',
      'メモリが16GB未満',
      'GPUが最低環境（GTX 1660・RX 5700）を下回る',
      'GPUドライバーが古い・ゲームファイルの破損',
    ],
    quickFacts: [
      {
        label: '発売日',
        value:
          '2026年12月3日。Commander Editionは11月30日から先行プレイ（公式）',
      },
      {
        label: '最低動作環境',
        value:
          'Windows 11／Core i5-10600K・Ryzen 5 2600X／GTX 1660・RX 5700／メモリ16GB／125GB',
      },
      {
        label: '推奨動作環境',
        value:
          'Windows 11／Core i7-12700・Ryzen 5 7600X／RTX 3060 Ti・RX 9060（8GB）／メモリ32GB',
      },
      {
        label: 'Windows 10',
        value:
          '動く。ただし公式の対応はWindows 11だけで、今後の更新での動作は保証されない（公式）',
      },
      {
        label: '容量とメモリ',
        value:
          '今は約100GB（うちムービー約25GB）。メモリは16GBで動き、32GBは推奨だが必須ではない（公式）',
      },
      {
        label: '日本語',
        value:
          'インターフェース・字幕は対応。フル音声は英語のみ（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: 'Windows 10で遊べるか不安',
        cause: '動作環境の表記はWindows 11',
        stepId: 'step-1',
      },
      {
        symptom: 'インストールできない・容量が足りない',
        cause: '125GBの空きがない',
        stepId: 'step-2',
      },
      {
        symptom: '重い・カクつく',
        cause: 'メモリ・GPUが足りない',
        stepId: 'step-3',
      },
      {
        symptom: '起動しない・すぐ落ちる',
        cause: 'ドライバー・ファイル・常駐ツール',
        stepId: 'step-4',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Windowsのバージョンを確認する',
        summary:
          '公式は、Windows 10でも動くと説明しています。ただしMicrosoftがWindows 10のサポートを終えたため、公式の動作環境にはWindows 11だけを載せています。',
        time: '約2分',
        risk: 'low',
        actions: [
          winver,
          'Windows 10の場合：公式によると動くが、公式の対応外のため、今後の更新で動かなくなっても保証されない',
          'クローズドベータで動いたPCなら、製品版も動くはずだと公式が案内している',
        ],
        note: 'Linuxで動いたという報告もあると公式は触れていますが、Windows 10と同じく公式の対応外です。',
      },
      {
        id: 'step-2',
        title: 'ストレージの空きを確認する',
        summary:
          '今のインストールは約100GB（うちムービーが約25GB）です。動作環境の125GBは、今後の更新やDLCのための余裕を含めた数字です（公式）。',
        time: '約3分',
        risk: 'low',
        actions: [
          'エクスプローラーで、インストール先のドライブに125GB以上の空きがあるか確認する',
          '足りない場合は、Steamの「設定」→「ストレージ」で、空きの多いドライブを選ぶ',
        ],
      },
      {
        id: 'step-3',
        title: 'メモリとGPUを確認する',
        summary:
          'メモリは16GBで動きます。32GBは推奨ですが必須ではなく、24GBでも動くと公式は説明しています。',
        time: '約5分',
        risk: 'low',
        actions: [
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」で、メモリの容量とGPUの名前を確認する',
          'メモリが16〜24GBの場合は、ブラウザーや録画ツールなど裏で動くアプリを閉じてから遊ぶ（公式は、使えるメモリは裏で動くアプリによって変わると説明）',
          'GPUが最低環境（GTX 1660・RX 5700）以上か確認する',
        ],
      },
      {
        id: 'step-4',
        title: 'GPUドライバーを更新し、ゲームファイルを確認する',
        summary: '起動しない・起動直後に落ちる場合に確認します。',
        time: '約15分',
        risk: 'low',
        actions: [
          driverUpdate,
          steamVerify,
          'Discord・Steamのオーバーレイ、録画・FPS表示ツールをオフにして起動を比べる',
        ],
      },
    ],
    avoid: [
      '発売前の動作環境だけで、メモリを32GBに増やす買い物を急がない（公式は32GBは必須ではないと説明）',
    ],
    cautions: [
      '発売前の情報です。発売後に公式が案内する不具合や修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: 'Windows 10で遊べますか？',
        answer:
          '公式は「Windows 10でも動く」と説明しています。ただし公式に対応しているのはWindows 11だけで、今後のアップデートでWindows 10での動作が続くかは保証されていません。',
      },
      {
        question: 'メモリ16GBで足りますか？',
        answer:
          '16GBが最低動作環境で、遊ぶことはできます。公式は32GBを推奨していますが、裏で動くアプリのための余裕で、必須ではないと説明しています。',
      },
      {
        question: '早く遊ぶ方法はありますか？',
        answer:
          'Commander Editionを予約購入すると、11月30日から3日早く遊べます。サウンドトラックと、2027年に配信予定の2つの拡張（春のBlood Ravens Story Prologue、夏のAftermath）も含まれます（公式）。',
      },
      {
        question: 'スペックが足りない時は？',
        answer:
          '公式は、NVIDIA GeForce NOWでSteamのライブラリから遊べるようになると発表しています。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：Warhammer 40,000: Dawn of War IV（動作環境・対応言語）',
        url: 'https://store.steampowered.com/app/2272360/',
      },
      {
        label:
          'Steamニュース（公式）：PCの動作環境のよくある質問（Windows 10・容量・メモリ）・Commander Edition',
        url: 'https://store.steampowered.com/news/app/2272360',
      },
    ],
    related: [],
    metaDescription:
      'Warhammer 40,000: Dawn of War IV（ドーン・オブ・ウォー4）PC版の推奨スペック。Windows 10で動くかの公式回答、125GBのうち今の容量は約100GB、メモリ16GBと32GBの違い、11月30日からの先行プレイまで公式情報をもとに解説。',
  }),
  make({
    gameSlug: 'rayman-legends-retold',
    slug: 'not-launching',
    category: 'launch',
    checkedAt: '2026-11-23',
    seoTitle:
      'Rayman Legends Retoldが起動しない時の対処法｜Ubisoft【PC版】',
    title:
      'Rayman Legends Retold（レイマン レジェンド リトールド）が起動しない時の対処法｜Ubisoftアカウント・SSD・Intel GPUのReBar【PC版】',
    shortTitle: '起動しない・Ubisoftアカウント',
    targetVersion: 'Steam版・2026年11月23日時点の公式情報（発売前）',
    symptom:
      'PC版が起動しない、Ubisoftアカウントの連携で止まる、別のPCで起動できない、Intel GPUで重い・動かない場合の確認手順です。',
    conclusion:
      'Steam版でもUbisoftアカウントが必要で、Steamアカウントと連携できます。DRMはDenuvoで、1日に5台までのPC認証の制限があります（Steamストアの表記）。インストール先はSSDが必須で、Intel GPUではResizable BAR（ReBar）を有効にする必要があります（公式）。',
    description:
      'Ubisoftが2026年12月3日に発売するRayman Legendsのリメイクです。Steam Deck認証済みで、60fpsを目標にしていると公式が案内しています。日本語の字幕と音声に対応しています。',
    causes: [
      'Ubisoftアカウントの連携が終わっていない',
      '1日に5台までのPC認証の制限（Denuvo）にかかった',
      'HDDにインストールしている（SSD必須）',
      'Intel GPUでResizable BAR（ReBar）が無効',
      'GPUが最低環境を下回る・ドライバーが古い・ファイルの破損',
    ],
    quickFacts: [
      { label: '発売日', value: '2026年12月3日（Steamストアの表記）' },
      {
        label: '最低動作環境',
        value:
          'Windows 10（64bit）／Core i3-8100・Ryzen 3 3100／GTX 1660（6GB）・RX 5500 XT（4GB）・Arc A580（8GB）／メモリ8GB（デュアルチャネル）／DirectX 12／SSD 33GB。1080p・60fps・低設定・アップスケーリング「品質」',
      },
      {
        label: '推奨動作環境',
        value:
          'Windows 11（64bit）／Core i5-8400・Ryzen 5 3600／RTX 2060 SUPER・RX 5700・Arc A750（8GB）／メモリ16GB。1080p・60fps・高設定',
      },
      {
        label: 'アカウント・DRM',
        value:
          'Ubisoftアカウントが必要（Steamと連携可）。Denuvo、1日に5台までのPC認証（Steamストアの表記）',
      },
      {
        label: 'Intel GPU',
        value: 'Resizable BAR（ReBar）の有効化が必須（公式）',
      },
      {
        label: '日本語',
        value: 'インターフェース・字幕・音声に対応（Steamストアの表記）',
      },
    ],
    diagnosis: [
      {
        symptom: '起動するとUbisoftのログインで止まる',
        cause: 'Ubisoftアカウントの連携',
        stepId: 'step-1',
      },
      {
        symptom: '別のPCで起動できない',
        cause: '1日5台までのPC認証の制限',
        stepId: 'step-2',
      },
      {
        symptom: '読み込みが長い・カクつく',
        cause: 'HDDにインストールしている',
        stepId: 'step-3',
      },
      {
        symptom: 'Intel GPUで重い・動かない',
        cause: 'Resizable BARが無効',
        stepId: 'step-4',
      },
      {
        symptom: '起動直後に落ちる・黒い画面のまま',
        cause: 'GPU・ドライバー・ファイル',
        stepId: 'step-5',
      },
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Ubisoftアカウントにログインし、Steamと連携する',
        summary:
          'Steamストアには「Ubisoftアカウントが必要（Steamアカウントとのリンクに対応）」と書かれています。公式は、Steam版でUbisoft Connect Liteのサービスを使えると案内しています。',
        time: '約5分',
        risk: 'low',
        actions: [
          '初めて起動した時に表示されるUbisoftのログイン画面で、Ubisoftアカウントにログインする（持っていない場合は作る）',
          'Steamアカウントとの連携を求められたら連携する',
          'ログインで止まる場合は、インターネットに接続できているかを確認してから、ゲームとSteamを再起動する',
        ],
      },
      {
        id: 'step-2',
        title: 'PC認証の制限（1日5台まで）を確認する',
        summary:
          'Steamストアには、DRMがDenuvoで「1日に5台まで」のPC認証の制限があると書かれています。',
        time: '約3分',
        risk: 'low',
        actions: [
          '同じ日に何台のPCで起動したかを確認する',
          '制限にかかった場合は、日を改めて起動する',
        ],
      },
      {
        id: 'step-3',
        title: 'SSDにインストールされているか確認する',
        summary:
          '公式の動作環境は、最低・推奨とも「SSD必須」で、空き容量は33GBです。',
        time: '約5分',
        risk: 'low',
        actions: [
          'Steamの「設定」→「ストレージ」で、ゲームが入っているドライブを確認する',
          'タスクマネージャー（Ctrl + Shift + Esc）の「パフォーマンス」で、そのドライブの種類（SSD／HDD）を確認する',
          'HDDの場合は、ストレージ画面でゲームを選び「移動」からSSDのドライブへ移す',
        ],
      },
      {
        id: 'step-4',
        title: 'Intel GPUではResizable BARを有効にする',
        summary:
          '公式の動作環境には「Intel GPUを使う場合はReBarを有効にする必要がある」と書かれています。',
        time: '約15分',
        risk: 'medium',
        actions: [
          'PCやマザーボードのメーカーの説明書・サポートページで、Resizable BAR（ReBar）が有効になっているかの確認方法を調べて確認する',
          '無効の場合は、メーカーの説明に従ってUEFI（BIOS）の設定で有効にする',
        ],
        note: 'UEFI（BIOS）の設定を変える前に、今の設定を写真などで控えておいてください。分からない項目は変えないでください。',
      },
      {
        id: 'step-5',
        title: 'GPUとドライバー、ゲームファイルを確認する',
        summary:
          '最低環境はGTX 1660（6GB）・RX 5500 XT（4GB）・Arc A580（8GB）、DirectX 12です。',
        time: '約15分',
        risk: 'low',
        actions: [
          'タスクマネージャーの「パフォーマンス」→「GPU」で、GPUの名前と「専用GPUメモリ」を確認する',
          driverUpdate,
          steamVerify,
        ],
      },
    ],
    avoid: [
      '起動できないからといって、PCを何台も切り替えて試さない（1日5台までの認証の制限があります）',
      '非公式のツールでDRMを外そうとしない',
    ],
    cautions: [
      '発売前の情報です。発売後に公式が案内する不具合や修正は、公式のお知らせもあわせて確認してください。',
    ],
    faqs: [
      {
        question: 'Ubisoftアカウントは必要ですか？',
        answer:
          'はい。Steamストアには「Ubisoftアカウントが必要（Steamアカウントとのリンクに対応）」と書かれています。',
      },
      {
        question: 'Steam Deckで遊べますか？',
        answer:
          '公式によると、Rayman Legends RetoldとRayman Origins: Enhanced EditionはどちらもSteam Deck認証済みで、60fpsを目標にしています。',
      },
      {
        question: '日本語で遊べますか？',
        answer:
          'Steamストアの表記では、日本語のインターフェース・字幕・音声に対応しています。',
      },
      {
        question: '友達と一緒に遊べますか？',
        answer:
          'Steamストアの表記では、画面分割での協力プレイ・対戦とRemote Play Togetherに対応しています。',
      },
    ],
    sources: [
      {
        label:
          'Steamストア：Rayman Legends Retold（動作環境・Ubisoftアカウント・DRM・対応言語）',
        url: 'https://store.steampowered.com/app/4084710/',
      },
      {
        label:
          'Steamニュース（公式）：PCの動作環境（SSD必須・Intel GPUのReBar）・Steam Deck認証',
        url: 'https://store.steampowered.com/news/app/4084710',
      },
    ],
    related: [],
    metaDescription:
      'Rayman Legends Retold（レイマン レジェンド リトールド）PC版が起動しない時の対処法。必要なUbisoftアカウントとSteamの連携、Denuvoの1日5台までの認証、SSD必須、Intel GPUのResizable BAR、動作環境を公式情報をもとに解説。',
  }),
];
