See [releases](https://github.com/jchantrell/chromatic-poe/releases) for all versions.
## [0.23.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.23.0...chromatic-poe-v0.23.1) (2026-12-14)


### Bug Fixes

* allow writing filters to Proton prefixes under hidden Steam folders ([a921183](https://github.com/jchantrell/chromatic-poe/commit/a92118313909087de7156a2c1792948b61d3bd6d))
* migrate PoE2 Shields class to the 1.0 shield classes ([9aa7c58](https://github.com/jchantrell/chromatic-poe/commit/9aa7c58c4a8265d6e907415bd03d74e72ea0ee10))

## [0.23.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.22.0...chromatic-poe-v0.23.0) (2026-12-12)


### Features

* support current filter syntax on import and export ([a540e99](https://github.com/jchantrell/chromatic-poe/commit/a540e992679c97fb93a6bcc26d6f9f2fcb55f726))


### Bug Fixes

* **data:** assign mods to wands, staves, sceptres, life flasks and new PoE2 classes ([2a30758](https://github.com/jchantrell/chromatic-poe/commit/2a307585aaeb3c62e6a215bcaea1db6d0d0d2181))
* **data:** categorise PoE1 3.30 scarabs, threads, lifeforce and new league classes ([2fefa6b](https://github.com/jchantrell/chromatic-poe/commit/2fefa6b5e5cf5ed80d41ff6fe4f798291f4f4146))
* **data:** decode HTML entities in wiki cargo responses ([38d0a08](https://github.com/jchantrell/chromatic-poe/commit/38d0a0865013b7a10fdafbc2a7f846f03031fbfc))
* **data:** fetch versions from GGG patch servers ([9b6561c](https://github.com/jchantrell/chromatic-poe/commit/9b6561c8452f33897c5f37cd2f49faf0de11bba3))
* **data:** map PoE2 1.0 targes, crest shields, meta gems and unlisted fragments ([f4a7167](https://github.com/jchantrell/chromatic-poe/commit/f4a7167a6fef25ea505ca9f6e2f227cf9790c145))
* **data:** only alert on real problems, not data churn ([d53948e](https://github.com/jchantrell/chromatic-poe/commit/d53948eb5eeeacc64ec5e36ccf7b045745921e31))
* **data:** read PoE1 stat descriptions from .csd and cache bundles on disk ([77374ec](https://github.com/jchantrell/chromatic-poe/commit/77374ec3188a31c63ccc3a7de53489f39aa6f530))
* **data:** use HeistObjectives._index after upstream schema dropped Name ([115ef93](https://github.com/jchantrell/chromatic-poe/commit/115ef933c35ff2072e12a6c3302d628d5e7d50ab))
* detect PoE2 from 0.x patch versions ([c252368](https://github.com/jchantrell/chromatic-poe/commit/c2523686e168bb7ab9fe3c2b5b5be22b445f4bc9))
* **editor:** surface bases removed from game data in item picker ([9ae6888](https://github.com/jchantrell/chromatic-poe/commit/9ae688894e27cf26a6103a3cff3e549f214e93ee))
* keep negated, multi-value and operator conditions intact on import ([ef7c948](https://github.com/jchantrell/chromatic-poe/commit/ef7c94850750dc970733b32ce1d9568ce49b527f))
* load art from the live CDN patch and drop dead version fallback ([7f4b92d](https://github.com/jchantrell/chromatic-poe/commit/7f4b92d073feaf1df08905afea40753d2eb88c31))
* reject invalid patch versions in app ([1a40b1f](https://github.com/jchantrell/chromatic-poe/commit/1a40b1fe72814beeea7d986b341024efae8d78a1))
* reload the right game window and detect PoE2 Proton prefix ([d208af1](https://github.com/jchantrell/chromatic-poe/commit/d208af143e45c6b7cf27aa95871e3052b98abb48))

## [0.22.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.21.0...chromatic-poe-v0.22.0) (2026-06-28)


### Features

* **editor:** disable save button when no unsaved changes ([9feb527](https://github.com/jchantrell/chromatic-poe/commit/9feb5272a68ab7eb837b8bb91345c808bda819e7))


### Bug Fixes

* **editor:** mark filter dirty when a batch edit begins ([be3f5f9](https://github.com/jchantrell/chromatic-poe/commit/be3f5f979341e4da1a89ef89f118cb290f531342))
* **sound:** align game toggle buttons with theme palette ([6a27f05](https://github.com/jchantrell/chromatic-poe/commit/6a27f051a9988f6cbf52d8b3996614e0c9aa487e))

## [0.21.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.20.0...chromatic-poe-v0.21.0) (2026-06-28)


### Features

* **app:** consolidate sidebar nav into single top bar ([d0dbcf7](https://github.com/jchantrell/chromatic-poe/commit/d0dbcf722d8340d8b9de39df73e8ab973042ab60))
* **app:** move home/sounds nav to right with settings ([a94538f](https://github.com/jchantrell/chromatic-poe/commit/a94538f9817e0856b7c161006c2dd59aaf2de894))
* **app:** replace home with back-to-filters button left of filter name ([91eddee](https://github.com/jchantrell/chromatic-poe/commit/91eddeedc25dec8ef40a5deaf5dc63bc0f6f486c))
* **app:** route-aware back button in app bar via router root layout ([514dc13](https://github.com/jchantrell/chromatic-poe/commit/514dc138fd56776d931abb51a007bb4d8977ea7d))
* **editor:** prompt user to add a rule in empty state ([2663bcd](https://github.com/jchantrell/chromatic-poe/commit/2663bcdd647204b5a1b6a8d6a123d8fd36d34712))
* **editor:** show 'No rules.' when list is empty ([28fcf0e](https://github.com/jchantrell/chromatic-poe/commit/28fcf0eb9006766451c2ddf54bbef6c47dfdcb05))
* **editor:** toggle text preview with eye icon, off by default ([521333e](https://github.com/jchantrell/chromatic-poe/commit/521333ebad1c712ace0f020bffe84ab6c40f92e4))
* **settings:** prefill poe directory picker with assumed path ([4abfae9](https://github.com/jchantrell/chromatic-poe/commit/4abfae9b6198c613872bf52f9cac668a6b4afe36))
* **sound:** add back button to sound manager ([37da3b0](https://github.com/jchantrell/chromatic-poe/commit/37da3b0eb706b052e9d1e12f3ed480fc5ee344d6))
* **theme:** adopt coolgrey neutral palette ([4fd0997](https://github.com/jchantrell/chromatic-poe/commit/4fd09978db858abe960a0ae5810812dc759f265f))


### Bug Fixes

* **app:** drop duplicate save toast, rely on toast.promise ([cb9dc94](https://github.com/jchantrell/chromatic-poe/commit/cb9dc940a509c77f3c06679037c983819baa167a))
* **editor:** add right margin to rule name input ([420026e](https://github.com/jchantrell/chromatic-poe/commit/420026e65e48c960e1c6f1fb59ceb8efca6c78f4))
* **editor:** align add-rule button to bottom of list ([f50394a](https://github.com/jchantrell/chromatic-poe/commit/f50394a70642e94a9783dcb55922c5129e440c15))
* **editor:** clear active rule when deleted ([116eb3f](https://github.com/jchantrell/chromatic-poe/commit/116eb3f78ffbfb1994a7059bb38c6436709afda3))
* **editor:** expand editor to full width when preview hidden ([b0f2044](https://github.com/jchantrell/chromatic-poe/commit/b0f2044ed9c4253efcc446a332f5ed3870ef5e99))
* **editor:** move text preview toggle beside close button, fix click ([9e2088a](https://github.com/jchantrell/chromatic-poe/commit/9e2088af66a754b14f69fdc13125a1d2b31bc550))
* **editor:** pad rule list from scrollbar and add rule button ([2595ea1](https://github.com/jchantrell/chromatic-poe/commit/2595ea1db5e9e41aa824286a061c18689ec059aa))

## [0.20.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.19.0...chromatic-poe-v0.20.0) (2026-06-27)


### Features

* **app:** resolve latest patch from GH release pointer ([a758d08](https://github.com/jchantrell/chromatic-poe/commit/a758d089be65b6e76341655de9d28390ddb4b84c))
* **data:** back off extraction cadence as patches age ([3b9029d](https://github.com/jchantrell/chromatic-poe/commit/3b9029d265acbe48266f2a0328e8cf39983fcc5c))
* **data:** notify only on core data change ([d72d09a](https://github.com/jchantrell/chromatic-poe/commit/d72d09afb7a43af425d45344b089a2d3241fe4ee))

## [0.19.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.18.1...chromatic-poe-v0.19.0) (2026-06-25)


### Features

* evict cached patch data beyond 3 most recent per game ([1aed92f](https://github.com/jchantrell/chromatic-poe/commit/1aed92fd480b24a992b559c0562b5f1740e3f538))


### Bug Fixes

* don't fail game data load when caching to IndexedDB fails ([9b63148](https://github.com/jchantrell/chromatic-poe/commit/9b631485099257d13886bfb16302459919e759d2))

## [0.18.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.18.0...chromatic-poe-v0.18.1) (2026-06-11)


### Bug Fixes

* persist only filter fields the constructor reads ([b8059bc](https://github.com/jchantrell/chromatic-poe/commit/b8059bcd37857f6bf9660ad1dd1d86cdb1aaa6d2))


### Performance Improvements

* add mutation batching and undo history cap to Filter ([c99bbc1](https://github.com/jchantrell/chromatic-poe/commit/c99bbc1a7c4efc146eed94fbfd6f64a41f33f153))
* commit slider and color picker drags as a single batch ([45105b8](https://github.com/jchantrell/chromatic-poe/commit/45105b8a5064a8abd33a966f394b21fd3f6a0a97))

## [0.18.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.17.0...chromatic-poe-v0.18.0) (2026-05-31)


### Features

* show item drop level in picker menu ([5c5badd](https://github.com/jchantrell/chromatic-poe/commit/5c5baddfc746ce6006ea5a4df7542a17ca30f9c3))

## [0.17.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.16.0...chromatic-poe-v0.17.0) (2026-05-12)


### Features

* persist release data (items, mods, minimap) in IndexedDB ([0cd3a42](https://github.com/jchantrell/chromatic-poe/commit/0cd3a426e99c1d6c91d472ed858225a267140d45))


### Bug Fixes

* prevent duplicate art download toast when toast ID is 0 ([3201097](https://github.com/jchantrell/chromatic-poe/commit/3201097c754210c50139aa00e07afde65f9a3193))

## [0.16.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.15.5...chromatic-poe-v0.16.0) (2026-05-11)


### Features

* disable poeladder integration for PoE2 ([14af655](https://github.com/jchantrell/chromatic-poe/commit/14af65541be366a3d11b46b6a6c6af98cc9246e3))

## [0.15.5](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.15.4...chromatic-poe-v0.15.5) (2026-05-11)


### Bug Fixes

* only show art download toast when there are assets to download ([0d23f7c](https://github.com/jchantrell/chromatic-poe/commit/0d23f7c6077adc3e16b67d2021de52320f154682))
* route all filter mutations through command system for consistent auto-save ([8d7910a](https://github.com/jchantrell/chromatic-poe/commit/8d7910a90bef2a87b8f6d29c26362f6ee5d0c3c7))

## [0.15.4](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.15.3...chromatic-poe-v0.15.4) (2026-05-10)


### Bug Fixes

* dismiss art toast immediately when all assets are cached ([706b73b](https://github.com/jchantrell/chromatic-poe/commit/706b73bea9a8e4fb2180e59e8bb89ea0a10149fb))

## [0.15.3](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.15.2...chromatic-poe-v0.15.3) (2026-05-10)


### Bug Fixes

* allow release-assets.githubusercontent.com redirect domain ([ead97b5](https://github.com/jchantrell/chromatic-poe/commit/ead97b53407e48c77ecb87d6a98462081aaf4eb4))
* linear progress bar across bundle download and data fetch ([a754080](https://github.com/jchantrell/chromatic-poe/commit/a754080667ebc727cf0d5fcb6c6989015e32344a))
* only show update toast when an update is available ([5c36304](https://github.com/jchantrell/chromatic-poe/commit/5c3630455dbcae44a4a3f5b9282322647fe308c2))
* prevent duplicate art download toast notifications ([c950116](https://github.com/jchantrell/chromatic-poe/commit/c950116bd34c8ade73b775e9e242b7a15078a274))
* suppress directory-not-set toast on startup ([151aae9](https://github.com/jchantrell/chromatic-poe/commit/151aae9bef87e5b3edf0d2b0f969b9c2030c407e))
* use version-appropriate column name for unmapped items query ([09d0d2a](https://github.com/jchantrell/chromatic-poe/commit/09d0d2a9f0da0485d8a7d2761b7eea44762ce687))

## [0.15.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.15.1...chromatic-poe-v0.15.2) (2026-05-10)


### Bug Fixes

* add node-gyp for better-sqlite3 builds on Node 24 CI ([b3be67f](https://github.com/jchantrell/chromatic-poe/commit/b3be67f93f5560d3fa08030f0a7f13a1f99e4ff5))
* upgrade better-sqlite3 to v12 for Node 24 prebuilt binaries ([8eecf80](https://github.com/jchantrell/chromatic-poe/commit/8eecf801bc3621c01aee2d8b04c070e8a7ab46aa))

## [0.15.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.15.0...chromatic-poe-v0.15.1) (2026-05-10)


### Bug Fixes

* skip better-sqlite3 native build in release workflow ([408315c](https://github.com/jchantrell/chromatic-poe/commit/408315cdb2148754c922f46deb1871bda37249ae))

## [0.15.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.14.0...chromatic-poe-v0.15.0) (2026-05-10)


### Features

* generate unmapped.json report in data pipeline ([ec49fd0](https://github.com/jchantrell/chromatic-poe/commit/ec49fd09fd1f393329f04a579194f3448a1e7ef3))
* local dev data loading and non-blocking item art ([f787ff2](https://github.com/jchantrell/chromatic-poe/commit/f787ff28528dd64cec102a4d808b400cf658358f))
* overhaul PoE2 item query to use exchange categories and fill coverage gaps ([e00ec46](https://github.com/jchantrell/chromatic-poe/commit/e00ec4615599582814eafdf13732149cbb26d095))


### Bug Fixes

* show toast errors for version fetch, data load, and minimap failures ([6c863d5](https://github.com/jchantrell/chromatic-poe/commit/6c863d56ea78045af29f61cfdb899945e932e1c5))

## [0.14.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.13.2...chromatic-poe-v0.14.0) (2026-05-10)


### Features

* add drop-enabled flags and filter retired uniques from notifications ([5d52298](https://github.com/jchantrell/chromatic-poe/commit/5d5229888113a8238ac817016c6db8d223e3ace9))
* consume pre-built data releases instead of client-side extraction ([bc9e0ed](https://github.com/jchantrell/chromatic-poe/commit/bc9e0eddd483d02626774e30ba3278585fc64166))


### Bug Fixes

* non-blocking item art, tauri scope, progress bar accuracy ([86ad84e](https://github.com/jchantrell/chromatic-poe/commit/86ad84e60bfb4d763e27ce1b0a0b1c585565f093))

## [0.13.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.13.1...chromatic-poe-v0.13.2) (2026-05-09)


### Bug Fixes

* update GemEffects to GemVariants per schema change ([b68fcde](https://github.com/jchantrell/chromatic-poe/commit/b68fcdeadcd721cd7dc402ce546a01e7b7ead843))

## [0.13.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.13.0...chromatic-poe-v0.13.1) (2026-03-21)


### Bug Fixes

* route item-picker and rule-name edits through command system for autosave ([c7a519b](https://github.com/jchantrell/chromatic-poe/commit/c7a519b074417a72b4fd8724ab3324f1310a2737))

## [0.13.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.12.2...chromatic-poe-v0.13.0) (2026-03-21)


### Features

* allow file upload for filter import on desktop ([1bd6bac](https://github.com/jchantrell/chromatic-poe/commit/1bd6bac851b6f5c65ba5e4430a099ce4538225ac))
* import/export raw filter definitions ([1d690e8](https://github.com/jchantrell/chromatic-poe/commit/1d690e8aa9dab88380481cb9b6586da0a08e2d3e))

## [0.12.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.12.1...chromatic-poe-v0.12.2) (2026-03-18)


### Bug Fixes

* avoid wiki rate limiting with larger page size and retry logic ([e29b919](https://github.com/jchantrell/chromatic-poe/commit/e29b9193bdec0edb241c096868b8124f8fc58e82))

## [0.12.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.12.0...chromatic-poe-v0.12.1) (2026-03-18)


### Reverts

* switch Linux runtime back to WebKitGTK from CEF ([765f880](https://github.com/jchantrell/chromatic-poe/commit/765f880d99888ad0a437feaba0b574d23a546980))

## [0.12.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.11.2...chromatic-poe-v0.12.0) (2026-03-17)


### Features

* add categories filter and Unique Tiers condition ([d3f0951](https://github.com/jchantrell/chromatic-poe/commit/d3f0951a75a337e352b1bcb20a5e03d73333b5f7))
* add Exceptional gem category to PoE1 item picker ([e68c0c1](https://github.com/jchantrell/chromatic-poe/commit/e68c0c1b2f98f2944902e0faa085ffeef49cdbca))
* add stored game data management to settings dialog ([4ae365a](https://github.com/jchantrell/chromatic-poe/commit/4ae365a1ab703653c1c825a1d40183f0c3bcecd0))
* clear bases when removing unique condition from rule ([6bfb5a1](https://github.com/jchantrell/chromatic-poe/commit/6bfb5a1f25ee2a52a6041dd6b57873c8c24a49c8))
* insert new rules below the selected rule ([d84b5fe](https://github.com/jchantrell/chromatic-poe/commit/d84b5fe99d6ef78b013f2e612557cef1dd414184))
* support multiple unique-collection rules with per-league filtering ([2886956](https://github.com/jchantrell/chromatic-poe/commit/28869568a63731edaf87d587de72e16a14328296))
* switch Linux runtime from WebKitGTK to CEF (Chromium) ([3fd4e19](https://github.com/jchantrell/chromatic-poe/commit/3fd4e198695670c5ec00eb536073261f620660ea))


### Bug Fixes

* autosave not triggering on undo/redo and silently losing data on close ([01a0083](https://github.com/jchantrell/chromatic-poe/commit/01a0083fa48cf987ee85bb78639cb0752765b661))
* cap dialog max height to 85vh for scrollability ([eb3674c](https://github.com/jchantrell/chromatic-poe/commit/eb3674c6115ed34502f394fd33f2c47612165f9b))
* include veiled, crafting, and essence mods in explicit mod picker ([5edf3f5](https://github.com/jchantrell/chromatic-poe/commit/5edf3f5061b29a5fbdd10f6249d73d4285cc5767))
* initialize mod picker with empty search results ([c51fb32](https://github.com/jchantrell/chromatic-poe/commit/c51fb3225b97b9dff2375586c10fc1d24bdf85ae))
* keep dialog close button fixed while content scrolls ([8a5c75e](https://github.com/jchantrell/chromatic-poe/commit/8a5c75e46969f7799403ff3864d6679bb54e1644))
* make settings dialog header sticky while scrolling ([b8edba2](https://github.com/jchantrell/chromatic-poe/commit/b8edba2511b59b8630734d3cf83859ceacb8d5b0))
* prevent 'and' display for mods with no stat descriptions ([ac57b5e](https://github.com/jchantrell/chromatic-poe/commit/ac57b5e39ab8d7a23241047a3cdadc03f92f9074))
* remove font-medium from selected rule styling ([076ae87](https://github.com/jchantrell/chromatic-poe/commit/076ae87e0220bf6b9c4510721a1326442119556d))
* remove group header rows from mod picker ([58dadc5](https://github.com/jchantrell/chromatic-poe/commit/58dadc550fc125c4c302e0298f79107d4dad2223))
* remove settings dialog header ([0a7cb2a](https://github.com/jchantrell/chromatic-poe/commit/0a7cb2aaf8640d266a49c14e58be1ea0413c28dc))
* sound picker scroll jumping and text overlap ([2529288](https://github.com/jchantrell/chromatic-poe/commit/252928863681f852bee3f979b72bc17f69f5cdec))
* strip embedded quotes from filter values to prevent double-wrapping ([7a3dc5f](https://github.com/jchantrell/chromatic-poe/commit/7a3dc5f357354b01ccc7da22c3ff98551bcb5265))
* use signal for virtualizer scroll ref so it reacts to mount ([d8d5cdb](https://github.com/jchantrell/chromatic-poe/commit/d8d5cdbb2b141816aacf371b257c77f7b293c220))
* virtualize sound picker dropdown for reactivity and performance ([e6e11a4](https://github.com/jchantrell/chromatic-poe/commit/e6e11a46f59dcea2db8f98cf036b8310bca61bd6))
* wire up map icon size slider onChange and improve layout ([c9ba3c7](https://github.com/jchantrell/chromatic-poe/commit/c9ba3c7838172b854e213ac3368407344b6342cf))


### Performance Improvements

* virtualize mod picker list with @tanstack/solid-virtual ([d48f48e](https://github.com/jchantrell/chromatic-poe/commit/d48f48e463e19088edf6b58ca02872b34d553731))

## [0.11.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.11.1...chromatic-poe-v0.11.2) (2026-03-05)


### Bug Fixes

* compare filter names without extension in listImportableFilters ([1537de4](https://github.com/jchantrell/chromatic-poe/commit/1537de4e4adb36ec537d2c518d6ebc28b620aead))
* encode filter names in URLs to support dots in names ([4453ba5](https://github.com/jchantrell/chromatic-poe/commit/4453ba5fb0562a10a4f4b5ec776524112b957a51))
* strip only trailing .filter extension to preserve dots in filter names ([476897b](https://github.com/jchantrell/chromatic-poe/commit/476897bb5d81533dae5512014ad3603627069bd1))

## [0.11.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.11.0...chromatic-poe-v0.11.1) (2026-03-01)


### Bug Fixes

* display socket colors in condition editor for imported SocketGroup/Sockets rules ([72705a8](https://github.com/jchantrell/chromatic-poe/commit/72705a8889e62e775f61083b1225e43e59f5278e))
* improve selected rule visibility and fix overlapping cell borders ([435ecd6](https://github.com/jchantrell/chromatic-poe/commit/435ecd6932eebdb24dd6284b52a210e18754e853))

## [0.11.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.10.5...chromatic-poe-v0.11.0) (2026-02-28)


### Features

* recursive sound discovery with PoE version toggle ([5a62d56](https://github.com/jchantrell/chromatic-poe/commit/5a62d564b60c2b96cb1c3576cb9f968d72fc902c))
* show warning icon for missing sound files in rule editor ([ae79726](https://github.com/jchantrell/chromatic-poe/commit/ae797268bd0c6eea99a9439cf5ae358d0c2478cc))


### Bug Fixes

* prevent rule name truncation in rule list by filling available width with ellipsis ([7c2abb5](https://github.com/jchantrell/chromatic-poe/commit/7c2abb56a29e459fd49bc690e88960b7e4f849bb))
* remove sound page title/description and toast when PoE directory is not set ([51dfb0e](https://github.com/jchantrell/chromatic-poe/commit/51dfb0e322e315c065f624d626b82e0a65e84e17))

## [0.10.5](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.10.4...chromatic-poe-v0.10.5) (2026-02-26)


### Bug Fixes

* apply ItemPicker base changes immediately instead of deferring to onCleanup ([cbd19ed](https://github.com/jchantrell/chromatic-poe/commit/cbd19edf4921774af7483fffeaed2f9f1850a28d))
* create audio elements on demand to avoid WebKitGTK GLib errors on Linux ([c139613](https://github.com/jchantrell/chromatic-poe/commit/c1396133867c09ce28d5e0af8f571df1fcc8d2d6))
* fetch audio data async to prevent Tauri asset protocol blocking webview ([8b5710b](https://github.com/jchantrell/chromatic-poe/commit/8b5710b38244996641889baa392db3f9c624addd))
* set GST_PLUGIN_SYSTEM_PATH_1_0 on Linux so AppImage finds host GStreamer plugins ([f5e5e52](https://github.com/jchantrell/chromatic-poe/commit/f5e5e5209bb24d6dc2ead6d85bdeef22ece0167f))
* use Web Audio API to bypass GStreamer/HTMLAudioElement in WebKitGTK AppImage ([9643bdf](https://github.com/jchantrell/chromatic-poe/commit/9643bdf705c0a5776b41dbaedc5a5669610c69c7))

## [0.10.4](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.10.3...chromatic-poe-v0.10.4) (2026-02-25)


### Bug Fixes

* lazy-load audio src to prevent Tauri prod build freeze on sound page ([6bae992](https://github.com/jchantrell/chromatic-poe/commit/6bae99233ec959c29a0b75afcf68ae0a3b2b6db7))
* replace Switch with ToggleGroup for PoE version selector ([6be4e14](https://github.com/jchantrell/chromatic-poe/commit/6be4e140f1c8576bdf9e311349583de475297074))

## [0.10.3](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.10.2...chromatic-poe-v0.10.3) (2026-02-25)


### Bug Fixes

* map PlayAlertSound between PoE params and internal sound ids on import/export ([d42a540](https://github.com/jchantrell/chromatic-poe/commit/d42a540c859df9f5a7d0524ed785aec98e57bbaf))


### Performance Improvements

* bypass solid proxy in command pattern clone/diff ([6760b68](https://github.com/jchantrell/chromatic-poe/commit/6760b688b1cf9df57326e899dd607d09591e7d89))

## [0.10.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.10.1...chromatic-poe-v0.10.2) (2026-02-24)


### Bug Fixes

* align Rust Tauri crate versions with JS packages ([66216cb](https://github.com/jchantrell/chromatic-poe/commit/66216cb1a87f26ab58884e885a1227ef7192f05c))

## [0.10.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.10.0...chromatic-poe-v0.10.1) (2026-02-24)


### Bug Fixes

* update [@tauri-apps](https://github.com/tauri-apps) JS packages to resolve Channel protocol mismatch ([96e160c](https://github.com/jchantrell/chromatic-poe/commit/96e160c445af05b71f52349cdb1b3c3645ae26a5))
* widen settings label columns from 6rem to 8rem to prevent text wrapping ([9a88729](https://github.com/jchantrell/chromatic-poe/commit/9a88729a9a636f5c9f29a6de1cf22617dc7cb38f))

## [0.10.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.9.0...chromatic-poe-v0.10.0) (2026-02-24)


### Features

* add dynamic unique collection filter rule via PoE Ladder API ([2f017cc](https://github.com/jchantrell/chromatic-poe/commit/2f017cce9c41edaa860da06b00756bb8037090f3))
* implement debounced autosave with settings toggle ([00aa69b](https://github.com/jchantrell/chromatic-poe/commit/00aa69ba61a22295dad347877f51afe3dd1d3357))
* make rule colors optional with toggleable enabled flag ([46efe5b](https://github.com/jchantrell/chromatic-poe/commit/46efe5b1a8f8ba6e025315ed33d4c42abc81b492))


### Bug Fixes

* overhaul filter import/export for correct BaseType handling and round-trip fidelity ([0785de9](https://github.com/jchantrell/chromatic-poe/commit/0785de9187dc0992cb77902d07e71952f950fa9c))

## [0.9.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.8.2...chromatic-poe-v0.9.0) (2026-02-22)


### Features

* add font selector to display settings ([b70de3c](https://github.com/jchantrell/chromatic-poe/commit/b70de3c774e5e4d66830af6cc265a4e27ef5908c))
* Add GH issue link to settings dialog ([c5ba98d](https://github.com/jchantrell/chromatic-poe/commit/c5ba98d2750ff4f0f18a7deacfd324da53eb4e67))
* add hover-to-reveal delete button on condition cards ([05919b9](https://github.com/jchantrell/chromatic-poe/commit/05919b98f9c36e674257ada3b846798274b9be59))
* add Sockets and SocketGroup condition support ([0f83e60](https://github.com/jchantrell/chromatic-poe/commit/0f83e60075912a1dd56d6585e8d40474456dc64b))
* add subtle selected state indicator for rule rows ([f097119](https://github.com/jchantrell/chromatic-poe/commit/f097119785f261ab95ee0813a5102ddd4a0bc4b8))
* dir picker for linux ([079d137](https://github.com/jchantrell/chromatic-poe/commit/079d137bfd5028e1414a47d48735a24b124714a9))
* few improvements for rule list layout ([cf47b9f](https://github.com/jchantrell/chromatic-poe/commit/cf47b9faf2bfd142f98fb7cd723bf6a203f27fe5))
* improved settings popover layout ([cf4b603](https://github.com/jchantrell/chromatic-poe/commit/cf4b6032268853ad83a383b65d059409fe5bf3bd))
* prevent items from being disabled ([c820e0c](https://github.com/jchantrell/chromatic-poe/commit/c820e0cca48d01a9857ec7e70cd31bb07caf3cfe))


### Bug Fixes

* adding missing http perms to tauri ([9e3d81b](https://github.com/jchantrell/chromatic-poe/commit/9e3d81b75357ce643a41b267b29ad11928c03ad5))
* class condition picker ([8b63968](https://github.com/jchantrell/chromatic-poe/commit/8b63968c0b0ea36d9f67cb2d9539a7d955b04e44))
* HasExplictMod import and operator ([ffb0991](https://github.com/jchantrell/chromatic-poe/commit/ffb0991a9615707b42bad14dd2116975fe1756b3))
* null check the poe dir ([f08dbe9](https://github.com/jchantrell/chromatic-poe/commit/f08dbe9b4a43ec7b50590533bda8510466dc6ca4))
* rehydrate conditions after duplicating a rule ([44b7def](https://github.com/jchantrell/chromatic-poe/commit/44b7defb9ea1006b3088b31014ec1e0db2dc22bc))
* Remove double quotes on imported sound paths ([e6ba27f](https://github.com/jchantrell/chromatic-poe/commit/e6ba27f386d40d4e755bfefe9e9350b606bc15e6))
* Save filter before app restart ([4257a72](https://github.com/jchantrell/chromatic-poe/commit/4257a72a345f5cd17f5e1c82eb12b4d75edc3be7))
* skip serialization of list conditions with no selections ([b3fad18](https://github.com/jchantrell/chromatic-poe/commit/b3fad1866193bae891c4b454b465c9c5a58bea8a))
* suppress directory toast before config is initialized ([20f7694](https://github.com/jchantrell/chromatic-poe/commit/20f769425d1efc2c97aca0a1248d1748ec0e0eeb))
* throw api error response ([f3b78e9](https://github.com/jchantrell/chromatic-poe/commit/f3b78e9abda93743a0ef3e63dcfe80bd9e51fd08))
* use raw CSS variable for toast background to prevent transparency ([d6d3044](https://github.com/jchantrell/chromatic-poe/commit/d6d3044daa1913d05517252140e685de5f7d8992))

## [0.8.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.8.1...chromatic-poe-v0.8.2) (2026-01-06)


### Bug Fixes

* Don't draft release ([8eda5ff](https://github.com/jchantrell/chromatic-poe/commit/8eda5ff96c824af20208adc954e43ebe9c9d74b4))

## [0.8.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.8.0...chromatic-poe-v0.8.1) (2026-01-06)


### Bug Fixes

* Don't draft release ([744ce38](https://github.com/jchantrell/chromatic-poe/commit/744ce38162f9fdb425bf52fb235e49e99c75150d))
* Explicitly create git tag in release workflow ([52ef88d](https://github.com/jchantrell/chromatic-poe/commit/52ef88ddd64e3669db9fd67cb998dcf88f4be487))


### Reverts

* "fix: Don't draft release" ([bcc4244](https://github.com/jchantrell/chromatic-poe/commit/bcc424464639476ce2f70462baaa8d7369e9f925))

## [0.8.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.7.2...chromatic-poe-v0.8.0) (2026-01-06)


### Features

* Support all newly added conditions ([5475349](https://github.com/jchantrell/chromatic-poe/commit/54753491f6fa98c8f45e3c59f639662511eaba08))
* Support importing mods and enchant conditions ([f1c090e](https://github.com/jchantrell/chromatic-poe/commit/f1c090e858c9b23c2ea921ee2aa0903d259157a6))

## [0.7.2](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.7.1...chromatic-poe-v0.7.2) (2026-01-06)


### Bug Fixes

* Add cloudflare account ID to wrangler config ([1a8bab4](https://github.com/jchantrell/chromatic-poe/commit/1a8bab473dfee4c7850a173364056e2efd86f53e))
* Add gh-pages and tauri env files ([28b5afe](https://github.com/jchantrell/chromatic-poe/commit/28b5afee367e86fffc1959e2f63cf4ce60466f6c))
* Add last-release-sha for manual starting point ([d2f945e](https://github.com/jchantrell/chromatic-poe/commit/d2f945e9ce0d6ee9fd34ddd97dda73e289c8d204))
* Add tauri localhost origin to proxy ([8572d78](https://github.com/jchantrell/chromatic-poe/commit/8572d78688195586b6ab1bb3d64ab580f8843bf2))
* GH release name ([ca4229b](https://github.com/jchantrell/chromatic-poe/commit/ca4229b494845cebe3c04d6be9bdc23b00b3a26b))
* Make tauri action and release-please play nice ([2a907fc](https://github.com/jchantrell/chromatic-poe/commit/2a907fc5b8eaa7aabd2acdb3e0392cca54cfe61c))
* Must specify GH repo when retrieving release ID ([f9d79d2](https://github.com/jchantrell/chromatic-poe/commit/f9d79d286ad0aafe597856d18b3117462f14d48a))
* Remove last-release-sha ([2848dfd](https://github.com/jchantrell/chromatic-poe/commit/2848dfd248fce6d77b77eee78a5e47d2cf86a3d2))


### Reverts

* Use correct wrangler syntax in GHA ([94d4501](https://github.com/jchantrell/chromatic-poe/commit/94d45015a8b9832f1f1380c7d43c2d5b9c113553))

## [0.7.1](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.7.0...chromatic-poe-v0.7.1) (2026-01-06)


### Bug Fixes

* add proxy urls in env files ([95488b9](https://github.com/jchantrell/chromatic-poe/commit/95488b911c315a04c4ae0d75183726676376742f))

## [0.7.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.6.0...chromatic-poe-v0.7.0) (2026-01-06)


### Features

* cloudflare worker cors proxy ([89f6f6b](https://github.com/jchantrell/chromatic-poe/commit/89f6f6bcfca60444e4524b8864dffd5eb78c895b))
* enchant mod support ([138cc17](https://github.com/jchantrell/chromatic-poe/commit/138cc17ce7fe04f5ad621b0eed05c2a4af5a526f))
* more granular app init progress bar ([8c9c0ce](https://github.com/jchantrell/chromatic-poe/commit/8c9c0cec2d64796700eee5efd47c8ecb7c7a9581))


### Bug Fixes

* application init race condition ([f57448d](https://github.com/jchantrell/chromatic-poe/commit/f57448db8d8e4297c5a85367fd23511468f2bbc3))
* make bool conditions serialise to correct syntax ([17da584](https://github.com/jchantrell/chromatic-poe/commit/17da5840881c67fb7b71b28047f6e0f83b6875c7))
* more init race conditions ([aa6c32d](https://github.com/jchantrell/chromatic-poe/commit/aa6c32d64b90a701298d554721faba8ba973d3ae))
* truncate progress toast msg ([0e8acf8](https://github.com/jchantrell/chromatic-poe/commit/0e8acf85645c2251e604b4b5b5c711da9508f148))

## [0.6.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.5.0...chromatic-poe-v0.6.0) (2025-12-23)


### Features

* undo/redo buttons in app bar ([a2aa415](https://github.com/jchantrell/chromatic-poe/commit/a2aa41559c8e7b6cdab3c96789fe0fb812dad69a))


### Bug Fixes

* avoid caching in filter preview ([a61ea8f](https://github.com/jchantrell/chromatic-poe/commit/a61ea8fe3d371dc78115b17152ecf5b86e0b5454))
* load filters together on page load ([e0197c9](https://github.com/jchantrell/chromatic-poe/commit/e0197c9f8116aad04f01feb584660d6f4338cb48))
* redo action shouldnt reapply raw condition ([6164053](https://github.com/jchantrell/chromatic-poe/commit/61640538dc026b09754ae7b4b7e1527d331c06bc))

## [0.5.0](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.4.9...chromatic-poe-v0.5.0) (2025-12-20)


### Features

* allow importable filters list to toggle between versions ([c886b16](https://github.com/jchantrell/chromatic-poe/commit/c886b1628c116abf5d4cdd96a671229b14fbb812))
* increase fuzzy search accuracy for rules ([7e98605](https://github.com/jchantrell/chromatic-poe/commit/7e9860599d1f8c6020762cefe8fe7d80aa34492d))
* more improvements to rule editor layout ([4b5b9c7](https://github.com/jchantrell/chromatic-poe/commit/4b5b9c7af5d58f61e7216e311da1bc516252d537))
* rule should only be sticky if it's expanded ([2211dd7](https://github.com/jchantrell/chromatic-poe/commit/2211dd7df271dfdf03d77fd847e145a8028c5415))
* virtualised scrolling for filter preview ([32f19a7](https://github.com/jchantrell/chromatic-poe/commit/32f19a7f54604209b9981def9f860d5de6682aa1))


### Bug Fixes

* add minor offset to rule list to prevent scrollbar ([44c963c](https://github.com/jchantrell/chromatic-poe/commit/44c963c6db826c20b6bad3fc96b2c38bba79f289))
* all browser warnings ([0695f45](https://github.com/jchantrell/chromatic-poe/commit/0695f45373df09ca737706b02c8273b4fba535eb))
* dont spellcheck rule names ([3f21810](https://github.com/jchantrell/chromatic-poe/commit/3f218105291678e1a49ef4129f691cbb310d20d1))
* imported sounds on desktop ([0093c1c](https://github.com/jchantrell/chromatic-poe/commit/0093c1c5e9efc97d820233e767ca7400d9b65355))
* layout issues for extremely long rule names ([c8b423b](https://github.com/jchantrell/chromatic-poe/commit/c8b423bcabd12a512af998009842bcd81f640fee))
* rule menu entry flex behaviour ([c4679ce](https://github.com/jchantrell/chromatic-poe/commit/c4679ce619b5d0fe185b3780103e23e7a2d29ec1))
* rule menu entry preview should be clickable ([ae092a4](https://github.com/jchantrell/chromatic-poe/commit/ae092a46f226b684a24448ffb0af5877b3cb65ba))
* use correct separator for OS when writing filter ([361caf9](https://github.com/jchantrell/chromatic-poe/commit/361caf97a93ad266631d09a7ffa2b87148fc6481))
* windows poe dir path ([39b01ac](https://github.com/jchantrell/chromatic-poe/commit/39b01ac7d9a256a871f287529e5c707b735a648b))


### Performance Improvements

* only update rule map icon when it changes ([e19550a](https://github.com/jchantrell/chromatic-poe/commit/e19550a9ee9019848ab9fdd7a7800522c4f4db85))

## [0.4.9](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.4.8...chromatic-poe-v0.4.9) (2025-12-19)


### Bug Fixes

* ensure all cfg files update on release ([b103266](https://github.com/jchantrell/chromatic-poe/commit/b103266d1c5d150f91433044453df103d7450f11))

## [0.4.8](https://github.com/jchantrell/chromatic-poe/compare/chromatic-poe-v0.4.7...chromatic-poe-v0.4.8) (2025-12-19)


### Features

* **core:** configure auto updates ([c361d68](https://github.com/jchantrell/chromatic-poe/commit/c361d68a042bd5e2662d3e2229340727c3b6027d))
* **core:** filter beams ([c676954](https://github.com/jchantrell/chromatic-poe/commit/c6769549871d5f7f5d6636941aa230dde84a72f9))
* **core:** item hierarchy picker implementation ([c085124](https://github.com/jchantrell/chromatic-poe/commit/c085124be197461b9345dceed686d92e84e54489))
* **core:** search index poc ([7bc6096](https://github.com/jchantrell/chromatic-poe/commit/7bc60961b67c90ca73064fe8239cb3f483c01d1b))
* **dat:** add poe2 unique items ([4e29af7](https://github.com/jchantrell/chromatic-poe/commit/4e29af7c0dc4a9f70243fdf4030719d93d1ba803))
* **dat:** add special casing for the road warrior ([b26c16c](https://github.com/jchantrell/chromatic-poe/commit/b26c16cbeb99a571b0ae3b51d870a1686261c522))
* **dat:** gem types ([32b2d87](https://github.com/jchantrell/chromatic-poe/commit/32b2d8776a555a7a5a995827788776953cc6fcc1))
* **dat:** unique bases, omens and improvements to hierarchy picker ([a0636f3](https://github.com/jchantrell/chromatic-poe/commit/a0636f377ddd053caae41451529b5cc1ff696286))
* **editor:** add 1000ms timeout to auto reload ([718c5a1](https://github.com/jchantrell/chromatic-poe/commit/718c5a1ae9e7d3c357af9ba5c9cc5c5466c93197))
* **editor:** add full text search for rules + item picker ([60f5f28](https://github.com/jchantrell/chromatic-poe/commit/60f5f286ad9494658a23c6fe2e137daf735e3d0f))
* **editor:** add minimal starter template ([23fb6f0](https://github.com/jchantrell/chromatic-poe/commit/23fb6f04043be9e29a1a1bd7683b50e3bbe9ca24))
* **editor:** auto reloading in game filter ([9cabf61](https://github.com/jchantrell/chromatic-poe/commit/9cabf61ddab95193c8b329009ba43a7c86db8000))
* **editor:** basic local storage implementation for web version ([e9d4ac4](https://github.com/jchantrell/chromatic-poe/commit/e9d4ac455c5178826639f401096b2a9e9c4ceee8))
* **editor:** check for updates on app launch + improve notifications ([7cb58a4](https://github.com/jchantrell/chromatic-poe/commit/7cb58a4e9560e84307ba1cb4dccd3250a45a39c6))
* **editor:** clean up styles of rule + condition sections ([ae24565](https://github.com/jchantrell/chromatic-poe/commit/ae245652ab583570c7e7b0c26067bd1d066a7775))
* **editor:** condition builder poc ([2f01cab](https://github.com/jchantrell/chromatic-poe/commit/2f01cab3bf9f03751abb782e752ffc5b68479862))
* **editor:** context menu entry to access base picker ([791d426](https://github.com/jchantrell/chromatic-poe/commit/791d426d8aa75411afca4c93cf96a411c3035423))
* **editor:** desktop importable filters ([289fb1f](https://github.com/jchantrell/chromatic-poe/commit/289fb1f9d365b8ed74727c72fb26fcd170702e23))
* **editor:** duplicate rules via context menu ([782e17d](https://github.com/jchantrell/chromatic-poe/commit/782e17d72e34857cbe27ceb74ac59ed64b5ad43b))
* **editor:** enable auto save at 15sec interval ([e9bee92](https://github.com/jchantrell/chromatic-poe/commit/e9bee92a04e7dc42c4a84e3c643b38917ed2e6bc))
* **editor:** functional condition builder and serialisation ([6a9e3df](https://github.com/jchantrell/chromatic-poe/commit/6a9e3df587aeef2ddae5cc0c51c3ef6a57d33b3e))
* **editor:** functional condition builder with toggles ([de0b6d6](https://github.com/jchantrell/chromatic-poe/commit/de0b6d64a4e1c6c87a50c47284c1af249cd31910))
* **editor:** icons for ancestors in hierarchy picker ([7e468a7](https://github.com/jchantrell/chromatic-poe/commit/7e468a79a35e593517d1d2036b79e0439da17a85))
* **editor:** improve filter import logic using fuzzy finding ([093f749](https://github.com/jchantrell/chromatic-poe/commit/093f74952cf3d1241872cc2cf926dcb4e8906577))
* **editor:** large amount of clean up for condition builder feature ([119bff0](https://github.com/jchantrell/chromatic-poe/commit/119bff01dd39d77cb04c052b1091ac15eac5b41b))
* **editor:** make add conditions ui searchable ([67ecdaa](https://github.com/jchantrell/chromatic-poe/commit/67ecdaa8673b3ca128ed3cc6921c5010942bb5c3))
* **editor:** minor toast notification improvements ([b9c505e](https://github.com/jchantrell/chromatic-poe/commit/b9c505e02fcb22c49717ade25453deb5716bb0a4))
* **editor:** notify if no updates available ([2a716a3](https://github.com/jchantrell/chromatic-poe/commit/2a716a396c46b7c6e07cb768d53a8889af936b7d))
* **editor:** pin rule container search box and create rule buttons ([e1bf1c7](https://github.com/jchantrell/chromatic-poe/commit/e1bf1c735b2e11805a67e160b491fc3294568965))
* **editor:** readd save filter notification and less spammy location ([e42a0f9](https://github.com/jchantrell/chromatic-poe/commit/e42a0f944d98507d434519b48c7f47d36b698100))
* **editor:** replace labels with text field inputs in condition sliders ([990acf6](https://github.com/jchantrell/chromatic-poe/commit/990acf6560bb40df051be3ab2692c3e63903f2a4))
* **editor:** rework routing & some minor qol improvements ([50ebac3](https://github.com/jchantrell/chromatic-poe/commit/50ebac31d5d89d71082a024662ac5f340898d7bc))
* **editor:** save to downloads for web version ([ba6052a](https://github.com/jchantrell/chromatic-poe/commit/ba6052a38fb637e0bba366a183fbc92a7006c270))
* **editor:** sortable rules ([8a67129](https://github.com/jchantrell/chromatic-poe/commit/8a6712997ec9d4941bfd6b9db80fb4c285c4ec1a))
* **editor:** sound management ui ([b7fe3a1](https://github.com/jchantrell/chromatic-poe/commit/b7fe3a1f5e2d44fbf72a71ff4ace969df3ea9dcd))
* **editor:** sound picker ([25c875d](https://github.com/jchantrell/chromatic-poe/commit/25c875dbac018f6fe8cc8e770425dd0eae092871))
* **editor:** swap to solid router for better path handling ([b791728](https://github.com/jchantrell/chromatic-poe/commit/b79172893dfe80e1c8dae1ad7e8efaa88e89f91e))
* **editor:** toast notifications for app update progress ([1cc1a03](https://github.com/jchantrell/chromatic-poe/commit/1cc1a03500c8cabe4ef6ce9783975796a4f06be0))
* **editor:** unique item support ([9cccd34](https://github.com/jchantrell/chromatic-poe/commit/9cccd3412cbbf58f45716c47cd0974c164a81e01))
* improve poe1 item hierarchy ([aa9fd6f](https://github.com/jchantrell/chromatic-poe/commit/aa9fd6f6b799a45d210616b8b43de27b080df82a))
* improve the init load sequence ([6aa194a](https://github.com/jchantrell/chromatic-poe/commit/6aa194a17e24a0b2af03553cdeeec25cac1a76ff))
* initial item mod condition implementation ([f443a31](https://github.com/jchantrell/chromatic-poe/commit/f443a31d84b4f693249205d0b732609e2e5d659f))
* load icon spritesheet into global store ([d10caf6](https://github.com/jchantrell/chromatic-poe/commit/d10caf6fc544bd0c19ee04e4f44e9648e4c26335))
* migrate mod support ([a38847b](https://github.com/jchantrell/chromatic-poe/commit/a38847b5a15e7f1624bcf3aa821212bb659cc18e))
* more improvements to init load sequence ([2f451dc](https://github.com/jchantrell/chromatic-poe/commit/2f451dc16e51ebc8313b0e7b86b27bf45357ceb3))
* scroll to index of unexpanded rule ([0f8c8b9](https://github.com/jchantrell/chromatic-poe/commit/0f8c8b98655d280af4f8f27f622803c578b5a7bd))
* shared drop preview component ([8dffbd5](https://github.com/jchantrell/chromatic-poe/commit/8dffbd543e13d9ac84886e8112babc4fb17758cd))
* sticky positioning for expanded rules ([3a213e3](https://github.com/jchantrell/chromatic-poe/commit/3a213e3d23a0264ff2d7fb5192af3371f7853d56))
* update poe1 query ([8050b97](https://github.com/jchantrell/chromatic-poe/commit/8050b97e49e669316f29ec129038dd5f2debd4ba))
* upgrade tailwind to v4 ([47a1bbf](https://github.com/jchantrell/chromatic-poe/commit/47a1bbf7fd40978ec3f2c98bac5db5aea8fba332))
* url path loading for filters ([54cb28e](https://github.com/jchantrell/chromatic-poe/commit/54cb28e7d0e593d55f5ca2a00d44222782645764))
* virtualised scrolling for rules ([f1bf17c](https://github.com/jchantrell/chromatic-poe/commit/f1bf17c123d673976221ac48f9527507b6438b7a))
* wip item mod support ([fa49738](https://github.com/jchantrell/chromatic-poe/commit/fa497381db52038badde1ab503dba4a64175c2ac))
* wip wiki support ([7c23543](https://github.com/jchantrell/chromatic-poe/commit/7c235434a2bc80ad18bb0422ed82b0308d529986))


### Bug Fixes

* allow filter to be saved to idb ([ed31e0d](https://github.com/jchantrell/chromatic-poe/commit/ed31e0d7d391bd94773489b96ecd7a847e2728e2))
* **backend:** clean up build warnings ([650f846](https://github.com/jchantrell/chromatic-poe/commit/650f8460ea7a7c7ed6adcd8fba7b66bc883ec83c))
* **ci:** github action angry about pnpm version ([fb2c0e1](https://github.com/jchantrell/chromatic-poe/commit/fb2c0e149ce9f14feebfd0f0162a475027445806))
* **ci:** install pnpm before node setup ([6070d6e](https://github.com/jchantrell/chromatic-poe/commit/6070d6e27b14642a1106e796cd10a6fda0565914))
* **ci:** invalid workflow syntax ([27b1338](https://github.com/jchantrell/chromatic-poe/commit/27b1338d6dbde1e9299881595a06a86f8e45187b))
* **ci:** simplify steps and fix syntax ([dcbe05f](https://github.com/jchantrell/chromatic-poe/commit/dcbe05fccb4bd07cfbaccaf1a689ff3d1bc07f64))
* **ci:** specify pnpm version ([49f2422](https://github.com/jchantrell/chromatic-poe/commit/49f2422528c935d310303273ba08b08d95abacfa))
* comment out linux build for now ([2a357cb](https://github.com/jchantrell/chromatic-poe/commit/2a357cb2dfdcf74d51b37ffaf42487328eb644dd))
* **dat:** change ordering of armour hierarchy ([4af6ebd](https://github.com/jchantrell/chromatic-poe/commit/4af6ebdaaacd19e734b196c504d277f048b3241c))
* **dat:** missing condition for eva/es bases ([77b4d44](https://github.com/jchantrell/chromatic-poe/commit/77b4d44d997b77db0b9a274886733921cfd9a204))
* **dat:** remove unnecessary alpha multiply on filter write ([0287643](https://github.com/jchantrell/chromatic-poe/commit/0287643443a75f09dad961ce272446a62f30473f))
* **dat:** special case wailing wall unique basetype ([b77a0b0](https://github.com/jchantrell/chromatic-poe/commit/b77a0b00e8f9010e6a0176ef9d2d9887c294f4d0))
* **dat:** uncomment file fetching ([91c19f4](https://github.com/jchantrell/chromatic-poe/commit/91c19f4ccd9776312285e7fa29f85db6b4b692ad))
* **editor:** add button for item picker in rule editor ([228103c](https://github.com/jchantrell/chromatic-poe/commit/228103c6fc38156f1abb9ad171d340745db60c67))
* **editor:** add default name to importable rules so they arent filtered ([784b77a](https://github.com/jchantrell/chromatic-poe/commit/784b77aeec1188ec3f3aa690a6c8e9928e650de7))
* **editor:** add max value of 5000 to all armour types ([8aea4a1](https://github.com/jchantrell/chromatic-poe/commit/8aea4a197dfe5c990ada9f9a9a87bccded46f06b))
* **editor:** another attempt at fixing img path issues in gh-pages ([1b00517](https://github.com/jchantrell/chromatic-poe/commit/1b005175785a6c5c91718cb1bcf6e5c65ab318e0))
* **editor:** attempt to fix missing map icon img ([1c963e9](https://github.com/jchantrell/chromatic-poe/commit/1c963e91250111b9b73e85f31a9802679c39bd7e))
* **editor:** beam color in drifted state ([4279762](https://github.com/jchantrell/chromatic-poe/commit/4279762d09fe45460b2cbfb0c4ccab0dfdc158c5))
* **editor:** better overflow handling in item picker ([c4308d1](https://github.com/jchantrell/chromatic-poe/commit/c4308d1573cc40b95d261f3c263d2dea88c692ac))
* **editor:** centre item picker + prevent child from causing overflow ([f988f51](https://github.com/jchantrell/chromatic-poe/commit/f988f511e15d665ad304effeba9c8f52d6284c36))
* **editor:** clean up state when disabling special cased branches ([d34b06c](https://github.com/jchantrell/chromatic-poe/commit/d34b06c9c060e28e7c309e216c35f2c40e69f9e8))
* **editor:** close button in dialog windows ([34b199f](https://github.com/jchantrell/chromatic-poe/commit/34b199f7737ac1e2c8ae522d00a89ea81221848c))
* **editor:** condition editor should represent current state ([6792ee6](https://github.com/jchantrell/chromatic-poe/commit/6792ee6febd0cdc788d068e2795cc107c24e0517))
* **editor:** copy + rename filter ([160bc6a](https://github.com/jchantrell/chromatic-poe/commit/160bc6a125c716d0733f6d12c5d78936fa511306))
* **editor:** correct casing for minimap png import ([9df135c](https://github.com/jchantrell/chromatic-poe/commit/9df135c57ccb3bef833cbbf4438ec8adb23d2291))
* **editor:** differentiate default & custom sounds properly ([5232bf1](https://github.com/jchantrell/chromatic-poe/commit/5232bf1aed2a768ed5345eea4e4f2f9812d5a4a8))
* **editor:** disabling a child shouldnt disable all siblings ([14d417b](https://github.com/jchantrell/chromatic-poe/commit/14d417b39652274c9012637de7873e023c22e3f6))
* **editor:** dont close item picker after selecting items ([586e7d0](https://github.com/jchantrell/chromatic-poe/commit/586e7d08216a8c2945eaf3e14cc5612964793620))
* **editor:** dont serialise empty list of item mods ([8682be5](https://github.com/jchantrell/chromatic-poe/commit/8682be5ae4ddf65ae46419f888feaf7d43fe0d12))
* **editor:** dumb shared ref regression ([7cb6d5a](https://github.com/jchantrell/chromatic-poe/commit/7cb6d5a79bc8e873bb41b035c7fc9d6e682941c9))
* **editor:** empty list of items shouldnt return true ([cd6def1](https://github.com/jchantrell/chromatic-poe/commit/cd6def1f2e7f81237bf9776edb4445b388c309bf))
* **editor:** enchanted bool condition ([5c6e739](https://github.com/jchantrell/chromatic-poe/commit/5c6e73961687f914767fe3532e79132195068701))
* **editor:** enforce dark mode for now ([9aba540](https://github.com/jchantrell/chromatic-poe/commit/9aba5401b1279d323f825c90172ae0c623f78330))
* **editor:** existing items not enabled in item picker ([00df2e2](https://github.com/jchantrell/chromatic-poe/commit/00df2e2dc86333a7a874df307e10604f3beb675a))
* **editor:** fetch cached and default sounds on page changes ([82f4ba3](https://github.com/jchantrell/chromatic-poe/commit/82f4ba32c5182748b3454c4c4292de2d53dbfb06))
* **editor:** handle corrupt cached sounds ([f99d7d4](https://github.com/jchantrell/chromatic-poe/commit/f99d7d4bc564e5dff32b542b5ea41ad1de41013a))
* **editor:** handle edge cases in legacy filter format ([98b135a](https://github.com/jchantrell/chromatic-poe/commit/98b135a0a7c4f9351e17e689a9a4f14f090f8ae8))
* **editor:** handle paths with base url ([7e2428e](https://github.com/jchantrell/chromatic-poe/commit/7e2428ef1e229d41364a6f79eb6161b683ad5455))
* **editor:** ignore a few unsupported conditions in import for now ([0ffe171](https://github.com/jchantrell/chromatic-poe/commit/0ffe17144d8069233bb8944b64b1a3c63b83a17e))
* **editor:** initial inaccurate state for item picker ([d4d6197](https://github.com/jchantrell/chromatic-poe/commit/d4d6197b39a7cfb3a7478c4550ed98394af4467c))
* **editor:** item picker name collision ([065d15c](https://github.com/jchantrell/chromatic-poe/commit/065d15c765379b83b188de02987f90c770e85061))
* **editor:** make item picker scrollable ([bfd6337](https://github.com/jchantrell/chromatic-poe/commit/bfd6337fc75d571ff4dc7fd9db744ccee73e5358))
* **editor:** make notification less noisy ([1265df7](https://github.com/jchantrell/chromatic-poe/commit/1265df702702dffc1f16f332a24ce08694869125))
* **editor:** make the whole side bar button clickable ([0ef96f4](https://github.com/jchantrell/chromatic-poe/commit/0ef96f40b73a64e81e2401f1ff9185d147cdc06f))
* **editor:** map icon not displaying because of gh-pages path ([8dd5643](https://github.com/jchantrell/chromatic-poe/commit/8dd5643c47ae30e5038ab5fe12e69f5779841d13))
* **editor:** mutual exclusivity for special cased branches ([973274b](https://github.com/jchantrell/chromatic-poe/commit/973274b0f20fab9d6a2e0bdf5b9ee73c9818ae05))
* **editor:** nested routing was a bad idea ([9e1157a](https://github.com/jchantrell/chromatic-poe/commit/9e1157acd4b1b3bdb74ddaa8ad43861a28d1b3e0))
* **editor:** pass the correct params to BaseType condition ([74aa253](https://github.com/jchantrell/chromatic-poe/commit/74aa2530e204b6b825d602017a699a3f419a0058))
* **editor:** re-enable auto reloading ([26c9425](https://github.com/jchantrell/chromatic-poe/commit/26c94258d6a07d6291a54c45ea1baaf941b5816f))
* **editor:** remove runtime version override ([ed67554](https://github.com/jchantrell/chromatic-poe/commit/ed675543e8536a82ab6729aca84f60e7722451ab))
* **editor:** remove the json preserve hack + other dead code ([0850563](https://github.com/jchantrell/chromatic-poe/commit/08505632bf8c65441c7918f08aed1d98c67ccb5b))
* **editor:** removing undefined condition removes condition object ([3a32418](https://github.com/jchantrell/chromatic-poe/commit/3a324181f2087022f3c826cd0c644ececb5d712d))
* **editor:** save and delete file semantics ([272aa0a](https://github.com/jchantrell/chromatic-poe/commit/272aa0a0cd57512d90e77ec19526637accb6749b))
* **editor:** scrollable rules ([93a3956](https://github.com/jchantrell/chromatic-poe/commit/93a3956f7f6c568680a9c3ff8c6baf4a2d737a6b))
* **editor:** search filter shouldnt exclude newly created rules ([c276429](https://github.com/jchantrell/chromatic-poe/commit/c276429d91e6762273783ff1f4695df99d3c3eae))
* **editor:** signal state drift on enabled conditions ([8302dc6](https://github.com/jchantrell/chromatic-poe/commit/8302dc63f8aeb3d96f6668eb2be66e73143e40f2))
* **editor:** socket count ([51cd729](https://github.com/jchantrell/chromatic-poe/commit/51cd7290bf15bd2265290d222ef5f0c9f31e3359))
* **editor:** use base url in route ([8046110](https://github.com/jchantrell/chromatic-poe/commit/80461102088f1ed9db377c5ddb982eff7c890b71))
* **editor:** use grid over hacky flex solution for app container ([b3cf165](https://github.com/jchantrell/chromatic-poe/commit/b3cf16584e6c5f734dbbfd97e6d2d929555dc924))
* **editor:** waystonetier over maptier ([832f8d2](https://github.com/jchantrell/chromatic-poe/commit/832f8d2cbbb51cf97d780df7e71b3e343a4ce5ae))
* explicitly create dirs prior to extract ([40fdc6b](https://github.com/jchantrell/chromatic-poe/commit/40fdc6b3418f0129524bd2b1c1bf566c754a1479))
* import over require for tailwind config ([bbe706f](https://github.com/jchantrell/chromatic-poe/commit/bbe706f40618c0844e824a1b6337f89e370dbcf2))
* make rules sorting + virtualisation more compatible ([dc8cfbc](https://github.com/jchantrell/chromatic-poe/commit/dc8cfbc75eb25899dca5c051b6ad0fd4053fd48e))
* minimap icons ([35c1cdf](https://github.com/jchantrell/chromatic-poe/commit/35c1cdffe1b472bf46b94555cab03df459cf05e2))
* only expanded rules should be sticky ([634d34e](https://github.com/jchantrell/chromatic-poe/commit/634d34eef23c2428e973626196c8cc56da91a28c))
* prevent hanging dialog after filter deletion ([d6eb696](https://github.com/jchantrell/chromatic-poe/commit/d6eb6962b6636bb5219fc8310daaba9121e729e6))
* readd search to item picker ([dd8c03b](https://github.com/jchantrell/chromatic-poe/commit/dd8c03bc04c1ea0b818f82546ad59e4fe55bbd70))
* remove generated minimap json from src control ([cd115da](https://github.com/jchantrell/chromatic-poe/commit/cd115da65ead497e6851c0e743a80736f8790fee))
* type errors/warnings ([6ef3e99](https://github.com/jchantrell/chromatic-poe/commit/6ef3e99bfa4c868b8e2597b000f5f438c73fc027))
* use local gif file over external link ([132b3eb](https://github.com/jchantrell/chromatic-poe/commit/132b3eb2a5a49402771ca129362418ce69b99896))
* use relative image dir ([d68c8fd](https://github.com/jchantrell/chromatic-poe/commit/d68c8fd4c24922b5d89cb2690bd201dd0a12d8f7))


### Performance Improvements

* **editor:** add memoizations and prevent redundant updates ([e9af0b9](https://github.com/jchantrell/chromatic-poe/commit/e9af0b996b1600bce8e6d35b563ca398c691ff92))


### Reverts

* "fix(dat): special case wailing wall unique basetype" ([d21fed6](https://github.com/jchantrell/chromatic-poe/commit/d21fed6c530a0d2a7dc98a103e7f0d7ce5b3611f))
* "revert: "fix(dat): special case wailing wall unique basetype"" ([7c743a8](https://github.com/jchantrell/chromatic-poe/commit/7c743a8180fbec87d1596aa50819340c8ff52c53))


### Miscellaneous Chores

* release 0.4.8 ([38c99ef](https://github.com/jchantrell/chromatic-poe/commit/38c99efddbc826b7950953b4f3505548c4d8a906))

## [0.4.7](https://github.com/jchantrell/chromatic-poe/compare/v0.4.6..v0.4.7) (2025-01-27)

### Bug Fixes

* **editor:** Better overflow handling in item picker ([c4308d1](https://github.com/jchantrell/chromatic-poe/commit/c4308d1573cc40b95d261f3c263d2dea88c692ac))

### Documentation

* Add vitaminmoo to acknowledgements ([51c4534](https://github.com/jchantrell/chromatic-poe/commit/51c4534d2fc4c08e47ee630eaddae44764c92027))

### Miscellaneous Chores

* **release:** V0.4.7 ([4afebc6](https://github.com/jchantrell/chromatic-poe/commit/4afebc6c40df4ec929eb01235b17925c5e1cfd52))
## [0.4.6](https://github.com/jchantrell/chromatic-poe/compare/v0.4.5..v0.4.6) (2025-01-20)

### Miscellaneous Chores

* **release:** V0.4.6 ([5c62efd](https://github.com/jchantrell/chromatic-poe/commit/5c62efdbf2e24e92425624b1cd3fc991621fb42a))
* Sync release version tags ([4e19314](https://github.com/jchantrell/chromatic-poe/commit/4e1931459e3c986b7ebb115b2177340b1411d81d))
## [0.4.5](https://github.com/jchantrell/chromatic-poe/compare/v0.4.4..v0.4.5) (2025-01-20)

### Features

* **core:** Configure auto updates ([c361d68](https://github.com/jchantrell/chromatic-poe/commit/c361d68a042bd5e2662d3e2229340727c3b6027d))
* **core:** Search index poc ([7bc6096](https://github.com/jchantrell/chromatic-poe/commit/7bc60961b67c90ca73064fe8239cb3f483c01d1b))
* **core:** Filter beams ([c676954](https://github.com/jchantrell/chromatic-poe/commit/c6769549871d5f7f5d6636941aa230dde84a72f9))
* **dat:** Add special casing for the road warrior ([b26c16c](https://github.com/jchantrell/chromatic-poe/commit/b26c16cbeb99a571b0ae3b51d870a1686261c522))
* **dat:** Unique bases, omens and improvements to hierarchy picker ([a0636f3](https://github.com/jchantrell/chromatic-poe/commit/a0636f377ddd053caae41451529b5cc1ff696286))
* **dat:** Add poe2 unique items ([4e29af7](https://github.com/jchantrell/chromatic-poe/commit/4e29af7c0dc4a9f70243fdf4030719d93d1ba803))
* **dat:** Gem types ([32b2d87](https://github.com/jchantrell/chromatic-poe/commit/32b2d8776a555a7a5a995827788776953cc6fcc1))
* **editor:** Make add conditions ui searchable ([67ecdaa](https://github.com/jchantrell/chromatic-poe/commit/67ecdaa8673b3ca128ed3cc6921c5010942bb5c3))
* **editor:** Minor toast notification improvements ([b9c505e](https://github.com/jchantrell/chromatic-poe/commit/b9c505e02fcb22c49717ade25453deb5716bb0a4))
* **editor:** Readd save filter notification and less spammy location ([e42a0f9](https://github.com/jchantrell/chromatic-poe/commit/e42a0f944d98507d434519b48c7f47d36b698100))
* **editor:** Add minimal starter template ([23fb6f0](https://github.com/jchantrell/chromatic-poe/commit/23fb6f04043be9e29a1a1bd7683b50e3bbe9ca24))
* **editor:** Enable auto save at 15sec interval ([e9bee92](https://github.com/jchantrell/chromatic-poe/commit/e9bee92a04e7dc42c4a84e3c643b38917ed2e6bc))
* **editor:** Check for updates on app launch + improve notifications ([7cb58a4](https://github.com/jchantrell/chromatic-poe/commit/7cb58a4e9560e84307ba1cb4dccd3250a45a39c6))
* **editor:** Toast notifications for app update progress ([1cc1a03](https://github.com/jchantrell/chromatic-poe/commit/1cc1a03500c8cabe4ef6ce9783975796a4f06be0))
* **editor:** Notify if no updates available ([2a716a3](https://github.com/jchantrell/chromatic-poe/commit/2a716a396c46b7c6e07cb768d53a8889af936b7d))
* **editor:** Add full text search for rules + item picker ([60f5f28](https://github.com/jchantrell/chromatic-poe/commit/60f5f286ad9494658a23c6fe2e137daf735e3d0f))
* **editor:** Replace labels with text field inputs in condition sliders ([990acf6](https://github.com/jchantrell/chromatic-poe/commit/990acf6560bb40df051be3ab2692c3e63903f2a4))
* **editor:** Add 1000ms timeout to auto reload ([718c5a1](https://github.com/jchantrell/chromatic-poe/commit/718c5a1ae9e7d3c357af9ba5c9cc5c5466c93197))
* **editor:** Clean up styles of rule + condition sections ([ae24565](https://github.com/jchantrell/chromatic-poe/commit/ae245652ab583570c7e7b0c26067bd1d066a7775))
* **editor:** Sound picker ([25c875d](https://github.com/jchantrell/chromatic-poe/commit/25c875dbac018f6fe8cc8e770425dd0eae092871))
* **editor:** Duplicate rules via context menu ([782e17d](https://github.com/jchantrell/chromatic-poe/commit/782e17d72e34857cbe27ceb74ac59ed64b5ad43b))
* **editor:** Unique item support ([9cccd34](https://github.com/jchantrell/chromatic-poe/commit/9cccd3412cbbf58f45716c47cd0974c164a81e01))
* **editor:** Functional condition builder with toggles ([de0b6d6](https://github.com/jchantrell/chromatic-poe/commit/de0b6d64a4e1c6c87a50c47284c1af249cd31910))
* **editor:** Functional condition builder and serialisation ([6a9e3df](https://github.com/jchantrell/chromatic-poe/commit/6a9e3df587aeef2ddae5cc0c51c3ef6a57d33b3e))
* **editor:** Save to downloads for web version ([ba6052a](https://github.com/jchantrell/chromatic-poe/commit/ba6052a38fb637e0bba366a183fbc92a7006c270))
* **editor:** Swap to solid router for better path handling ([b791728](https://github.com/jchantrell/chromatic-poe/commit/b79172893dfe80e1c8dae1ad7e8efaa88e89f91e))
* **editor:** Basic local storage implementation for web version ([e9d4ac4](https://github.com/jchantrell/chromatic-poe/commit/e9d4ac455c5178826639f401096b2a9e9c4ceee8))
* **editor:** Icons for ancestors in hierarchy picker ([7e468a7](https://github.com/jchantrell/chromatic-poe/commit/7e468a79a35e593517d1d2036b79e0439da17a85))
* **editor:** Condition builder poc ([2f01cab](https://github.com/jchantrell/chromatic-poe/commit/2f01cab3bf9f03751abb782e752ffc5b68479862))
* **editor:** Sortable rules ([8a67129](https://github.com/jchantrell/chromatic-poe/commit/8a6712997ec9d4941bfd6b9db80fb4c285c4ec1a))
* **editor:** Context menu entry to access base picker ([791d426](https://github.com/jchantrell/chromatic-poe/commit/791d426d8aa75411afca4c93cf96a411c3035423))

### Bug Fixes

* **backend:** Clean up build warnings ([650f846](https://github.com/jchantrell/chromatic-poe/commit/650f8460ea7a7c7ed6adcd8fba7b66bc883ec83c))
* **ci:** Github action angry about pnpm version ([fb2c0e1](https://github.com/jchantrell/chromatic-poe/commit/fb2c0e149ce9f14feebfd0f0162a475027445806))
* **ci:** Simplify steps and fix syntax ([dcbe05f](https://github.com/jchantrell/chromatic-poe/commit/dcbe05fccb4bd07cfbaccaf1a689ff3d1bc07f64))
* **ci:** Invalid workflow syntax ([27b1338](https://github.com/jchantrell/chromatic-poe/commit/27b1338d6dbde1e9299881595a06a86f8e45187b))
* **ci:** Specify pnpm version ([49f2422](https://github.com/jchantrell/chromatic-poe/commit/49f2422528c935d310303273ba08b08d95abacfa))
* **ci:** Install pnpm before node setup ([6070d6e](https://github.com/jchantrell/chromatic-poe/commit/6070d6e27b14642a1106e796cd10a6fda0565914))
* **dat:** Missing condition for eva/es bases ([77b4d44](https://github.com/jchantrell/chromatic-poe/commit/77b4d44d997b77db0b9a274886733921cfd9a204))
* **dat:** Uncomment file fetching ([91c19f4](https://github.com/jchantrell/chromatic-poe/commit/91c19f4ccd9776312285e7fa29f85db6b4b692ad))
* **dat:** Special case wailing wall unique basetype ([b77a0b0](https://github.com/jchantrell/chromatic-poe/commit/b77a0b00e8f9010e6a0176ef9d2d9887c294f4d0))
* **dat:** Change ordering of armour hierarchy ([4af6ebd](https://github.com/jchantrell/chromatic-poe/commit/4af6ebdaaacd19e734b196c504d277f048b3241c))
* **dat:** Remove unnecessary alpha multiply on filter write ([0287643](https://github.com/jchantrell/chromatic-poe/commit/0287643443a75f09dad961ce272446a62f30473f))
* **editor:** Pass the correct params to BaseType condition ([74aa253](https://github.com/jchantrell/chromatic-poe/commit/74aa2530e204b6b825d602017a699a3f419a0058))
* **editor:** Make item picker scrollable ([bfd6337](https://github.com/jchantrell/chromatic-poe/commit/bfd6337fc75d571ff4dc7fd9db744ccee73e5358))
* **editor:** Centre item picker + prevent child from causing overflow ([f988f51](https://github.com/jchantrell/chromatic-poe/commit/f988f511e15d665ad304effeba9c8f52d6284c36))
* **editor:** Dont close item picker after selecting items ([586e7d0](https://github.com/jchantrell/chromatic-poe/commit/586e7d08216a8c2945eaf3e14cc5612964793620))
* **editor:** Search filter shouldnt exclude newly created rules ([c276429](https://github.com/jchantrell/chromatic-poe/commit/c276429d91e6762273783ff1f4695df99d3c3eae))
* **editor:** Add default name to importable rules so they arent filtered ([784b77a](https://github.com/jchantrell/chromatic-poe/commit/784b77aeec1188ec3f3aa690a6c8e9928e650de7))
* **editor:** Handle corrupt cached sounds ([f99d7d4](https://github.com/jchantrell/chromatic-poe/commit/f99d7d4bc564e5dff32b542b5ea41ad1de41013a))
* **editor:** Ignore a few unsupported conditions in import for now ([0ffe171](https://github.com/jchantrell/chromatic-poe/commit/0ffe17144d8069233bb8944b64b1a3c63b83a17e))
* **editor:** Handle edge cases in legacy filter format ([98b135a](https://github.com/jchantrell/chromatic-poe/commit/98b135a0a7c4f9351e17e689a9a4f14f090f8ae8))
* **editor:** Fetch cached and default sounds on page changes ([82f4ba3](https://github.com/jchantrell/chromatic-poe/commit/82f4ba32c5182748b3454c4c4292de2d53dbfb06))
* **editor:** Differentiate default & custom sounds properly ([5232bf1](https://github.com/jchantrell/chromatic-poe/commit/5232bf1aed2a768ed5345eea4e4f2f9812d5a4a8))
* **editor:** Re-enable auto reloading ([26c9425](https://github.com/jchantrell/chromatic-poe/commit/26c94258d6a07d6291a54c45ea1baaf941b5816f))
* **editor:** Make the whole side bar button clickable ([0ef96f4](https://github.com/jchantrell/chromatic-poe/commit/0ef96f40b73a64e81e2401f1ff9185d147cdc06f))
* **editor:** Enchanted bool condition ([5c6e739](https://github.com/jchantrell/chromatic-poe/commit/5c6e73961687f914767fe3532e79132195068701))
* **editor:** Add max value of 5000 to all armour types ([8aea4a1](https://github.com/jchantrell/chromatic-poe/commit/8aea4a197dfe5c990ada9f9a9a87bccded46f06b))
* **editor:** Empty list of items shouldnt return true ([cd6def1](https://github.com/jchantrell/chromatic-poe/commit/cd6def1f2e7f81237bf9776edb4445b388c309bf))
* **editor:** Clean up state when disabling special cased branches ([d34b06c](https://github.com/jchantrell/chromatic-poe/commit/d34b06c9c060e28e7c309e216c35f2c40e69f9e8))
* **editor:** Add button for item picker in rule editor ([228103c](https://github.com/jchantrell/chromatic-poe/commit/228103c6fc38156f1abb9ad171d340745db60c67))
* **editor:** Close button in dialog windows ([34b199f](https://github.com/jchantrell/chromatic-poe/commit/34b199f7737ac1e2c8ae522d00a89ea81221848c))
* **editor:** Enforce dark mode for now ([9aba540](https://github.com/jchantrell/chromatic-poe/commit/9aba5401b1279d323f825c90172ae0c623f78330))
* **editor:** Mutual exclusivity for special cased branches ([973274b](https://github.com/jchantrell/chromatic-poe/commit/973274b0f20fab9d6a2e0bdf5b9ee73c9818ae05))
* **editor:** Item picker name collision ([065d15c](https://github.com/jchantrell/chromatic-poe/commit/065d15c765379b83b188de02987f90c770e85061))
* **editor:** Waystonetier over maptier ([832f8d2](https://github.com/jchantrell/chromatic-poe/commit/832f8d2cbbb51cf97d780df7e71b3e343a4ce5ae))
* **editor:** Signal state drift on enabled conditions ([8302dc6](https://github.com/jchantrell/chromatic-poe/commit/8302dc63f8aeb3d96f6668eb2be66e73143e40f2))
* **editor:** Remove the json preserve hack + other dead code ([0850563](https://github.com/jchantrell/chromatic-poe/commit/08505632bf8c65441c7918f08aed1d98c67ccb5b))
* **editor:** Removing undefined condition removes condition object ([3a32418](https://github.com/jchantrell/chromatic-poe/commit/3a324181f2087022f3c826cd0c644ececb5d712d))
* **editor:** Scrollable rules ([93a3956](https://github.com/jchantrell/chromatic-poe/commit/93a3956f7f6c568680a9c3ff8c6baf4a2d737a6b))
* **editor:** Socket count ([51cd729](https://github.com/jchantrell/chromatic-poe/commit/51cd7290bf15bd2265290d222ef5f0c9f31e3359))
* **editor:** Save and delete file semantics ([272aa0a](https://github.com/jchantrell/chromatic-poe/commit/272aa0a0cd57512d90e77ec19526637accb6749b))
* **editor:** Condition editor should represent current state ([6792ee6](https://github.com/jchantrell/chromatic-poe/commit/6792ee6febd0cdc788d068e2795cc107c24e0517))
* **editor:** Correct casing for minimap png import ([9df135c](https://github.com/jchantrell/chromatic-poe/commit/9df135c57ccb3bef833cbbf4438ec8adb23d2291))
* **editor:** Another attempt at fixing img path issues in gh-pages ([1b00517](https://github.com/jchantrell/chromatic-poe/commit/1b005175785a6c5c91718cb1bcf6e5c65ab318e0))
* **editor:** Beam color in drifted state ([4279762](https://github.com/jchantrell/chromatic-poe/commit/4279762d09fe45460b2cbfb0c4ccab0dfdc158c5))
* **editor:** Map icon not displaying because of gh-pages path ([8dd5643](https://github.com/jchantrell/chromatic-poe/commit/8dd5643c47ae30e5038ab5fe12e69f5779841d13))
* **editor:** Existing items not enabled in item picker ([00df2e2](https://github.com/jchantrell/chromatic-poe/commit/00df2e2dc86333a7a874df307e10604f3beb675a))
* **editor:** Attempt to fix missing map icon img ([1c963e9](https://github.com/jchantrell/chromatic-poe/commit/1c963e91250111b9b73e85f31a9802679c39bd7e))
* **editor:** Nested routing was a bad idea ([9e1157a](https://github.com/jchantrell/chromatic-poe/commit/9e1157acd4b1b3bdb74ddaa8ad43861a28d1b3e0))
* **editor:** Use base url in route ([8046110](https://github.com/jchantrell/chromatic-poe/commit/80461102088f1ed9db377c5ddb982eff7c890b71))
* **editor:** Handle paths with base url ([7e2428e](https://github.com/jchantrell/chromatic-poe/commit/7e2428ef1e229d41364a6f79eb6161b683ad5455))
* **editor:** Use grid over hacky flex solution for app container ([b3cf165](https://github.com/jchantrell/chromatic-poe/commit/b3cf16584e6c5f734dbbfd97e6d2d929555dc924))
* **editor:** Disabling a child shouldnt disable all siblings ([14d417b](https://github.com/jchantrell/chromatic-poe/commit/14d417b39652274c9012637de7873e023c22e3f6))
* **editor:** Initial inaccurate state for item picker ([d4d6197](https://github.com/jchantrell/chromatic-poe/commit/d4d6197b39a7cfb3a7478c4550ed98394af4467c))
* Import over require for tailwind config ([bbe706f](https://github.com/jchantrell/chromatic-poe/commit/bbe706f40618c0844e824a1b6337f89e370dbcf2))
* Use local gif file over external link ([132b3eb](https://github.com/jchantrell/chromatic-poe/commit/132b3eb2a5a49402771ca129362418ce69b99896))
* Comment out linux build for now ([2a357cb](https://github.com/jchantrell/chromatic-poe/commit/2a357cb2dfdcf74d51b37ffaf42487328eb644dd))
* Remove generated minimap json from src control ([cd115da](https://github.com/jchantrell/chromatic-poe/commit/cd115da65ead497e6851c0e743a80736f8790fee))
* Prevent hanging dialog after filter deletion ([d6eb696](https://github.com/jchantrell/chromatic-poe/commit/d6eb6962b6636bb5219fc8310daaba9121e729e6))
* Explicitly create dirs prior to extract ([40fdc6b](https://github.com/jchantrell/chromatic-poe/commit/40fdc6b3418f0129524bd2b1c1bf566c754a1479))
* Use relative image dir ([d68c8fd](https://github.com/jchantrell/chromatic-poe/commit/d68c8fd4c24922b5d89cb2690bd201dd0a12d8f7))

### Code Refactoring

* **core:** Dat and img fetching wip ([0ac4a1a](https://github.com/jchantrell/chromatic-poe/commit/0ac4a1a3bb988c17b4c4f409dc44f74eb8db64e6))
* **core:** More sweeping changes ([0872a9b](https://github.com/jchantrell/chromatic-poe/commit/0872a9bcbd1dc663eeb007328d4b1ddab1bb27f0))
* **dat:** Clean up dat export a bit ([2d7450e](https://github.com/jchantrell/chromatic-poe/commit/2d7450e0c7b2a17eefcce9dd32e4730709d5126d))
* **dat:** More data munging work ([a90dbce](https://github.com/jchantrell/chromatic-poe/commit/a90dbcee177e260e7d19e7e4adc85711ac695a2e))
* **editor:** Finish refactor towards condition arrays ([ec90be9](https://github.com/jchantrell/chromatic-poe/commit/ec90be901e872a1624238310d99c01a7cc368e27))
* **editor:** Improve styling for map and icon pickers ([dafac1b](https://github.com/jchantrell/chromatic-poe/commit/dafac1b4a997ab193d441dc5affbc45c393103b8))
* **editor:** Further improvements to rule/condition editor styling ([fb65322](https://github.com/jchantrell/chromatic-poe/commit/fb65322f4682a43aad138f317d66e53b2af41a4c))
* **editor:** Improve rule editing experience ([a9ad166](https://github.com/jchantrell/chromatic-poe/commit/a9ad1669d5cae73e1770bc867e01a0ca8ed7f4cb))
* **editor:** Clean up colour picker implementation ([58d7701](https://github.com/jchantrell/chromatic-poe/commit/58d770123db89541e793e78b7830b928d8e2b6f1))
* **editor:** Clean up app container and scrollable areas ([5803e5b](https://github.com/jchantrell/chromatic-poe/commit/5803e5b99fe110a67006644e3ca80749e6c4fe22))
* **editor:** Remove more dead code ([08e88f1](https://github.com/jchantrell/chromatic-poe/commit/08e88f1180468b5ea77e61e2792e6f033aadafd6))
* **editor:** Clean up and remove dead code ([3edd072](https://github.com/jchantrell/chromatic-poe/commit/3edd0724d2653feba834bfc064ffbb5029dafe20))
* Clean up handling of static assets ([cf9e607](https://github.com/jchantrell/chromatic-poe/commit/cf9e6078f6d66bfb5be9ff4cabb6363c56e744dc))
* Begin cleaning up db query ([ce7b076](https://github.com/jchantrell/chromatic-poe/commit/ce7b07694f308e505d33820f9fc813e0ca512496))

### Documentation

* Expand on development overview and instructions ([7ceb393](https://github.com/jchantrell/chromatic-poe/commit/7ceb393c403b99e3960e1ec8720c3e453f7fb9d9))
* Add acknowledgements ([7d39eeb](https://github.com/jchantrell/chromatic-poe/commit/7d39eeb40f3bc3b384d39f5fce42ca098abe1cc9))
* Make download count work ([6bdcb27](https://github.com/jchantrell/chromatic-poe/commit/6bdcb27aac64f3702dc4f98d56633fdbfd458712))
* Update README ([cd79f3a](https://github.com/jchantrell/chromatic-poe/commit/cd79f3abfb64b5d55628cf9c9d7e4611e84c023e))
* Fix inconsistent character casing ([5ff85bc](https://github.com/jchantrell/chromatic-poe/commit/5ff85bcfbeace3aca4a47608acbb4015597185ff))
* Add pre-release note and icon ([cfe47be](https://github.com/jchantrell/chromatic-poe/commit/cfe47beb845a7466d5abd4a41cbe6c3888032946))
* Add poewiki api use case ([642be65](https://github.com/jchantrell/chromatic-poe/commit/642be652fa155bba0b6d36b34d77783e57ccc5d7))

### Performance Improvements

* **editor:** Add memoizations and prevent redundant updates ([e9af0b9](https://github.com/jchantrell/chromatic-poe/commit/e9af0b996b1600bce8e6d35b563ca398c691ff92))

### Styles

* **editor:** Consistent item pickers ([d9f4724](https://github.com/jchantrell/chromatic-poe/commit/d9f4724ed327d413d40d56d13e21b8b9eee2f232))
* **editor:** Static size for item picker popover ([cbebd67](https://github.com/jchantrell/chromatic-poe/commit/cbebd67e5c1ad916cd1e6058cce1448c15ec5cf2))
* **editor:** Make rule expansion more intuitive ([7d55409](https://github.com/jchantrell/chromatic-poe/commit/7d554097d9eb31399091ffaf696f19cbca0b9b3e))
* **editor:** Enforce minimum width on rule list ([a995662](https://github.com/jchantrell/chromatic-poe/commit/a995662631e0d1ae10f11d4da9ded6141a888e97))
* Improve picker and general editor ([5e72981](https://github.com/jchantrell/chromatic-poe/commit/5e729813a6b4c619baef41145cbfe69b4e63ce7c))
* Update settings popover ([36eecbe](https://github.com/jchantrell/chromatic-poe/commit/36eecbec61df5e1917405e5f69c0dcd421498422))

### Miscellaneous Chores

* **backend:** Remove unneeded permissions ([6ad7e4d](https://github.com/jchantrell/chromatic-poe/commit/6ad7e4d892aec34e4d8505da0e7265b28a957ce6))
* **backend:** Separate out filter reload logic to its own file ([ad749b6](https://github.com/jchantrell/chromatic-poe/commit/ad749b63e36720b22da9be259768a66cd9d20501))
* **dat:** Interim bump to latest patch ([9bd4cd8](https://github.com/jchantrell/chromatic-poe/commit/9bd4cd8a56378eeb128ab17192e426bdb25e49eb))
* **dat:** Add default filter sounds to src ([2457a1f](https://github.com/jchantrell/chromatic-poe/commit/2457a1f1b1443b9220522417ed223ccfc523989c))
* **editor:** Update minimal template ([ae12de2](https://github.com/jchantrell/chromatic-poe/commit/ae12de23b095ade7ce777e7d4f08661f59e3cca7))
* **editor:** Delete redundant file ([e9ca16c](https://github.com/jchantrell/chromatic-poe/commit/e9ca16c11d2718e70331c88c4260d90b693faf14))
* **release:** V0.4.5 ([65d4849](https://github.com/jchantrell/chromatic-poe/commit/65d48498151a16223e17aadeb2ad985c7ee1ab3e))
* **release:** V0.4.4 ([3b793f4](https://github.com/jchantrell/chromatic-poe/commit/3b793f4542570ae91b51ac10eb78801639c62e4a))
* Remove unnecessary debug logs ([ed6f14a](https://github.com/jchantrell/chromatic-poe/commit/ed6f14a4bc388e6b85550f58e66d1982dc4d5ba3))
* Add remainder of changelog ([ccb7cd1](https://github.com/jchantrell/chromatic-poe/commit/ccb7cd1996eb34906a0aac6267d2fab0c2ea6408))
* Add missing job dependency ([19a1b09](https://github.com/jchantrell/chromatic-poe/commit/19a1b09a571a5b3f8c53054bb7de0c64ef8cae02))
* Fix release script ([4e450ba](https://github.com/jchantrell/chromatic-poe/commit/4e450ba22697bfc834a45e8d4d48c41d6d78167a))
* Remove debug logs ([68aae3a](https://github.com/jchantrell/chromatic-poe/commit/68aae3afd0b5fa04ed94a08bf8e89a53102cdb48))
* Add base changelog file ([5134300](https://github.com/jchantrell/chromatic-poe/commit/51343003b96bf40953a97f2fca2b31737a1bfe29))
* Add git cliff changelogs + tagged release process ([9dfeabf](https://github.com/jchantrell/chromatic-poe/commit/9dfeabf166f257c88440bc3a787eb585a9a5ad02))
* Bump to 0.4.3 ([ff194b2](https://github.com/jchantrell/chromatic-poe/commit/ff194b2ad3fb2e2d10ec4fe9cca024c99e7a854c))
* Bump to 0.4.1 ([af8ed65](https://github.com/jchantrell/chromatic-poe/commit/af8ed6536fe963a39d957fc5d2321f6b6fc8f088))
* Expose necessary secrets as env vars ([962740b](https://github.com/jchantrell/chromatic-poe/commit/962740b8dd564aa98b2ddfccc1234395ca479c30))
* Fetch current patch version from alternate source ([3404d62](https://github.com/jchantrell/chromatic-poe/commit/3404d6239f30e1900681d0b3dcfe7c17dfc3ab0e))
* Manually set patch version for now ([6fd4e8e](https://github.com/jchantrell/chromatic-poe/commit/6fd4e8ef27d74ed995914fc3599fd086b4e9c23c))
* Bump to 0.3.0 ([7a80656](https://github.com/jchantrell/chromatic-poe/commit/7a8065658b094269dbbc43e8accb49b502e752ac))
* Always fetch latest patch version ([a5f338f](https://github.com/jchantrell/chromatic-poe/commit/a5f338f7f4ab43d29816d38f374efde4bb6d73ef))
* Add nvmrc ([50d3a7d](https://github.com/jchantrell/chromatic-poe/commit/50d3a7dac80dfdfd432ffc70ad810f57d5286ec0))
* Bump to 0.2.0 ([ca63459](https://github.com/jchantrell/chromatic-poe/commit/ca63459c52a68a7f3e4d301cff45d96042699419))
* Add a showcase gif to README ([39e8e88](https://github.com/jchantrell/chromatic-poe/commit/39e8e88ce9486cd63e4287590e1af1979cf8a414))
* Update readme ([2f033bf](https://github.com/jchantrell/chromatic-poe/commit/2f033bfa2a2157ab0445d7fbcee7537bfde4e65b))
* Add missing permissions for gh-pages ([15aa36d](https://github.com/jchantrell/chromatic-poe/commit/15aa36d9b62ba4724d078c22c5cb8d4051e75b8c))
* Merge to one action and add concurrency limit ([5db6fe8](https://github.com/jchantrell/chromatic-poe/commit/5db6fe87f2e920a326896cfbc6d33be6e386482d))
* Clean up dependencies ([3a33904](https://github.com/jchantrell/chromatic-poe/commit/3a3390415e648fce52eb1baf33a581be2feeceb4))
* Add cache to imagemagick step and renable ubuntu build ([2264eb9](https://github.com/jchantrell/chromatic-poe/commit/2264eb9c16af0beaf2cbd1cbdf41866bb4ec3c2b))
* Get latest imagemagick version ([1808dd8](https://github.com/jchantrell/chromatic-poe/commit/1808dd870c25f1f8523137ed7c4e6fa533276122))
* Fix duplicate step id ([c60b8ab](https://github.com/jchantrell/chromatic-poe/commit/c60b8abab250bd0a505d12c6786ec456ea237c87))
* Separate gh-pages deploy to another action ([5cb2de9](https://github.com/jchantrell/chromatic-poe/commit/5cb2de9016c75c49f4febaae9c2291bad383f44f))
* Specify pnpm version ([9bc7900](https://github.com/jchantrell/chromatic-poe/commit/9bc7900aec1e54b8cfdec5c200048cb537e71381))
* Install pnpm before attempting build ([ca21ad6](https://github.com/jchantrell/chromatic-poe/commit/ca21ad693f10a8cd60367c31aeedaaecf076505e))
* Fix gh pages path issue ([191fe7c](https://github.com/jchantrell/chromatic-poe/commit/191fe7caa617477616cad3ae01516ccf1a7b8c84))
* Give write permissions to the correct job ([57a3007](https://github.com/jchantrell/chromatic-poe/commit/57a30076731960b89ec83b719b93bd0ad61632a7))
* Add missing permissions for gh pages ([cdc0d04](https://github.com/jchantrell/chromatic-poe/commit/cdc0d041dd8f227e8064bbdd4edf9b8e124fea40))
* Publish artifact to github pages ([f2db963](https://github.com/jchantrell/chromatic-poe/commit/f2db963d43d7c7b289e1460eb7251b137608be1d))
* Add README ([8f44d12](https://github.com/jchantrell/chromatic-poe/commit/8f44d12b965046943508bd61e78baad3da5bb4cb))
* Disable light theme and delete unused file ([2213972](https://github.com/jchantrell/chromatic-poe/commit/2213972512efa8968dd82573a5d4db1c4e63c54b))
* Update dependencies ([dd10388](https://github.com/jchantrell/chromatic-poe/commit/dd1038810d83fa8fc3975d5be6552fb567bc3ab7))
* Run workflow on push to main ([edea383](https://github.com/jchantrell/chromatic-poe/commit/edea383b9e5ac691af1229c2f5a44f0786b067f1))
* Use choco over winget ([d655c0f](https://github.com/jchantrell/chromatic-poe/commit/d655c0ff50259f4359ab378d2e6cc973a8fc2933))
* Install imagemagick prior to extract ([52e4db1](https://github.com/jchantrell/chromatic-poe/commit/52e4db1aa0e9ba31c01c255e647e62eafb1a7c84))
* Global install pathofexile-dat ([35d4fcc](https://github.com/jchantrell/chromatic-poe/commit/35d4fcc711249145bd4e79605ecd2f9831c1f15d))
* Convert to single shell script for game file extract ([ce581fa](https://github.com/jchantrell/chromatic-poe/commit/ce581fabb9b23c91cdcb5e2b09c18b30ea6f0912))
* Set default shell to bash ([f3ef7ef](https://github.com/jchantrell/chromatic-poe/commit/f3ef7ef80ae6c23c0e90f3024fd1915c96a74605))
* Preserve spritesheet dir ([14cbdaf](https://github.com/jchantrell/chromatic-poe/commit/14cbdaf1554c99512698c18c99594ddd1a120eac))
* Add workflow steps to fetch & extract game files ([b8eef65](https://github.com/jchantrell/chromatic-poe/commit/b8eef6500a0fbe1c989939af84609a68990e6b18))
* Add github workflow for builds ([2fa9c1d](https://github.com/jchantrell/chromatic-poe/commit/2fa9c1d0d17bdcbf5a449c5772f1a57ba3d24208))

### Reverts

* "revert: "fix(dat): special case wailing wall unique basetype"" ([7c743a8](https://github.com/jchantrell/chromatic-poe/commit/7c743a8180fbec87d1596aa50819340c8ff52c53))
* "fix(dat): special case wailing wall unique basetype" ([d21fed6](https://github.com/jchantrell/chromatic-poe/commit/d21fed6c530a0d2a7dc98a103e7f0d7ce5b3611f))

### Core

* Basic filter styling ([6dbde4b](https://github.com/jchantrell/chromatic-poe/commit/6dbde4b35e4bc63f6fcfba6177bcb6bea1e24f70))
* Working drag drop + undo redos ([6cfdd81](https://github.com/jchantrell/chromatic-poe/commit/6cfdd819534b01680e8c46a8527998387aa9e8c4))
* Migrate to mobx ([71a66f4](https://github.com/jchantrell/chromatic-poe/commit/71a66f444b3939ba9f643c1a081f86d40aa573f0))
* Clean refactor ([cb210e3](https://github.com/jchantrell/chromatic-poe/commit/cb210e3559c83761debbf32fd7afa135e26091ec))
* Undos/redos and drag and drop improvements ([140c48d](https://github.com/jchantrell/chromatic-poe/commit/140c48d8f31190ebf161765f4149743ca7861eff))
* Drap/drop + sorting & basic filter serialisation ([8e3b3bd](https://github.com/jchantrell/chromatic-poe/commit/8e3b3bdd839aff97d0ab13984c70ba2715be9443))
* Db and category ui improvements ([8013065](https://github.com/jchantrell/chromatic-poe/commit/8013065d5c76d0e18efd663e8f8e4fbb5fed28dd))
* File system improvements ([7f228ff](https://github.com/jchantrell/chromatic-poe/commit/7f228ff2816210ec2bffc21b0775431e92f0f121))
* Load screen and storage improvements ([22c0b1c](https://github.com/jchantrell/chromatic-poe/commit/22c0b1c2f23f5a5165955b5c863d5b22f861813e))
* Initial commit ([a99e44a](https://github.com/jchantrell/chromatic-poe/commit/a99e44a98a2b1ef73a0d34cd2ca5599b672672ef))
