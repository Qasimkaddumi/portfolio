'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "5156fab909c9d3a05ea0cbe972104639",
"assets/AssetManifest.bin.json": "4005f684b419051d5bafffbca10bab2c",
"assets/assets/content/portfolio.json": "0ca00ac1fc23ffc9bc1722dfe150ae61",
"assets/assets/media/aramco-kt_Aramco-KT-Game_001.png": "30d7d6484ed634735720186944216038",
"assets/assets/media/aramco-kt_Aramco-KT-Game_002.png": "46edb493d9e22575899018fc83e95e95",
"assets/assets/media/aramco-kt_Aramco-KT-Game_003.png": "9f22563745b5ad1d5eaeb41493567b55",
"assets/assets/media/aramco-kt_Aramco-KT-Game_004.png": "1f7dc47b9bef0d92ba7a36b3a73ffe7c",
"assets/assets/media/badir_AddTitle.jpg": "85185cada10c35030d1d5a9a38187888",
"assets/assets/media/badir_login_page.png": "df5083371e0b9799004768b74bb49cce",
"assets/assets/media/badir_PinLocation.jpg": "547859391e96a14476a9b065483fd782",
"assets/assets/media/badir_ReportCreatedSuccessfully.jpg": "b043c724d3b077352f9865e258654619",
"assets/assets/media/badir_Report_explore_1_.png": "912229088e896b574ba86c5be1aaeb57",
"assets/assets/media/badir_Statues2.jpg": "c6c81e45c3298d7bf4a38ab986f9d719",
"assets/assets/media/chicken_attack_6hWpOI.png": "6c3ecb692a93a35289ba91e3b0d48ece",
"assets/assets/media/chicken_attack_v40GYo.png": "944c4c12aefa6347df4402ec080c50b1",
"assets/assets/media/chicken_attack_zfDNpB.png": "644d749e8c198aded637a307ac2b7d00",
"assets/assets/media/client_al_hussein_bin_talal_university_AHUlogo-3898180071.png": "fa0ac5b522d8565e5611c772e36586d4",
"assets/assets/media/client_aramco_saudi_aramco_logo-51804142.png": "0b58ba606a344d89af07bc80fe3d74df",
"assets/assets/media/client_aramco_saudi_aramco_logo-freelogovectors.net_-3951804142.png": "0b58ba606a344d89af07bc80fe3d74df",
"assets/assets/media/client_chickmania_entertainment_chickmania-logo_l1200-3994290713-removebg-preview.png": "092ce8431b0611976d31c798689c7115",
"assets/assets/media/client_chickmania_entertainment_chickmania-logo_l1200-3994290713.jpg": "bee89106c9dd2523106e6cf2a2251b16",
"assets/assets/media/client_crown_prince_foundation_AATXAJy_T2_Wk4oiWh7RhIWuPWjqfWLkBBytZsMQfQ_3Ds900-c-k-c0xffffffff-no-rj-mo-3450859091-removebg-preview.png": "6c509764651ee169c00883a15319d216",
"assets/assets/media/client_crown_prince_foundation_OIP-4024097446.jpg": "1fbd5bf9f9b0d7392cd4038b54a9874f",
"assets/assets/media/client_dimensions_games_studio_media-3315785726.png": "64a10b606bdf30e24df0aa99e0f88ba0",
"assets/assets/media/client_endless_EndlessOS-956321299.png": "4c9b18bac6cc4fb3ab694d2fc83b9d3c",
"assets/assets/media/client_jiacc_logo_new-10-3954389872-removebg-preview.png": "7c7387dd45fa8e07af1c24ca76a89822",
"assets/assets/media/client_jiacc_logo_new-10-3954389872.jpg": "a62ea1e0d81c498cb0bce125805ca021",
"assets/assets/media/client_king_abdullah_fund_for_development_kafdlogo-3820906147.png": "cd5a31707726c2b021dd0cfa7c3401ae",
"assets/assets/media/client_king_abdullah_fund_for_development_kafdlogo6147.png": "acfa472d1db3778fb134184066f12f3d",
"assets/assets/media/client_manzel_technologies_manzel_technologies_logo-1205388841.jpg": "2e04973b819171043a65a8619c4d5cd8",
"assets/assets/media/client_modee_MODEE_logo-2406159053.jpg": "3530e0f048409dfdb3c6847aadd77434",
"assets/assets/media/client_national_technology_parade_NTP-Logo_-_Copy.jpg": "1cfb74ca81a24c6b2749d96bb5e13e2a",
"assets/assets/media/client_the_jordan_gaming_lab_86-862811_jordan-gaming-lab-gaming-lab-842082162.jpg": "347e16970326d5d664b042fdb91d3f22",
"assets/assets/media/client_vyltic_1762668829477-1504032348.jpg": "572b1251da2c8964d8811daf1bb1f2fc",
"assets/assets/media/collect-the-fare_CTF_Android_Store_1.png": "4e0be6c21603e7b4c56aae9060a4297e",
"assets/assets/media/collect-the-fare_CTF_Android_Store_2.png": "293c9d79a8def41ab128699debb8a5d1",
"assets/assets/media/collect-the-fare_CTF_Android_Store_3.png": "1306c6ed857f475f0bda7c4ef72450fb",
"assets/assets/media/collect-the-fare_CTF_Android_Store_4.png": "3ca400ebd1567e8d788f1fb2aec1cd59",
"assets/assets/media/daleel_AICameraScreen.png": "3634568a3e2a8728f7a27b717f121db1",
"assets/assets/media/daleel_FilterDialog.png": "9de317ceed1bd3002e0f074ac1a53357",
"assets/assets/media/daleel_GoogleMapsScreen.png": "5cae8bbdded119decad246258eb4b299",
"assets/assets/media/daleel_ManageAppointmentCancelDialog.png": "22019d5632f68dca68b8128b043c18ff",
"assets/assets/media/daleel_ManageAppointmentScreenPageFive.png": "c751bb58ef09d3fb8fdf12d008e58481",
"assets/assets/media/daleel_ManageAppointmentScreenPageFour.png": "cb99f8859735f8faf50801ddda56abbc",
"assets/assets/media/daleel_ManageAppointmentScreenPageThree.png": "18e11e361210a520175467fca1e20471",
"assets/assets/media/daleel_RequesterCameraSelectionScreen.png": "88cbcad8c1542b0b1e2b4cf622451952",
"assets/assets/media/daleel_RequesterDrawer.png": "fa484f1d7c6622cac28f2a91ff622188",
"assets/assets/media/daleel_RequesterHomeScreen.png": "15e9e79dc89b2c76cbe3bd0878ca38b7",
"assets/assets/media/daleel_SignInScreen.png": "bdcffe55ae3add8a9d26ded42f7e2dc3",
"assets/assets/media/daleel_VolunteerCalenderScreen.png": "389344a59c44524e63d039fa746d2a93",
"assets/assets/media/daleel_VolunteerHomeScreen.png": "bb03f73fb3d26ae447769debbe0d21ec",
"assets/assets/media/daleel_VolunteerProfile.png": "55955fc5d76f28b8dac4a993cf571d39",
"assets/assets/media/khalf-al-abwab_1.png": "11e350fd2ae37f2c9986c08de4217089",
"assets/assets/media/khalf-al-abwab_2.png": "431e804548180efc4d2a562e5e5591dc",
"assets/assets/media/khalf-al-abwab_Game_icon.png": "a7592ae3cc1be3b2b74b917718c93cd6",
"assets/assets/media/khalf-al-abwab_image_1.png": "a5d4bea38210c078a47ed766a0dbe1d0",
"assets/assets/media/khalf-al-abwab_image_3.png": "02ca5bb06cc33d3fd7d763567fc1c467",
"assets/assets/media/khalf-al-abwab_Screenshot_2024-03-07_102447.png": "02781a29cc6eb82e73ea979d6f001707",
"assets/assets/media/light_click_XSdmSR.png": "def20af5ddfd4b684e8a88d875056e97",
"assets/assets/media/light_click_XVJYrR.png": "566c49a0587893fa629ad608de5a4236",
"assets/assets/media/light_click_ZIbhCn.png": "22cb1e9025d9a519b104c4f7debc4561",
"assets/assets/media/new-project-7_WoodReaper_10.webp": "3ae5da374227fe4c26744ca60938214b",
"assets/assets/media/new-project-7_WoodReaper_11.webp": "a705bcbd0051504833f4136ed6de4ab9",
"assets/assets/media/new-project-7_WoodReaper_12.webp": "6550db97197eee9bcf476e074d95bca5",
"assets/assets/media/new-project-7_WoodReaper_13.webp": "17327312966fbb90e70543db94d0fb85",
"assets/assets/media/new-project-7_WoodReaper_14.webp": "2ca3c69de4a8ba60770d41303f6d8037",
"assets/assets/media/new-project-7_WoodReaper_2.png": "ac7a13986e70fadcf5c3e391076a628d",
"assets/assets/media/new-project-7_WoodReaper_3.png": "4d97e871f81d3283c5a32c89567f1baf",
"assets/assets/media/new-project-7_WoodReaper_4.png": "6c43ea715de0ce4a29c6ad763673fc3e",
"assets/assets/media/new-project-7_WoodReaper_5.png": "365a0225fb3f1989349afcf0d1717a58",
"assets/assets/media/new-project-7_WoodReaper_6.png": "ac4b8d1d80d2107cc3e70d686689135c",
"assets/assets/media/new-project-7_WoodReaper_7.png": "d9cd510bd588db755ded5a55371ce552",
"assets/assets/media/new-project-7_WoodReaper_9.webp": "4b55549259c8e897f158407d4927cdd5",
"assets/assets/media/siege_Siege_1.png": "a59c7abdbe98ad55858e4925c6174660",
"assets/assets/media/siege_Siege_2.png": "b6f7cb8f9ba9d6a624fd60be36fdfd9f",
"assets/assets/media/siege_Siege_3.png": "7ac07de1fb5af8e06fd310f15511aedc",
"assets/assets/media/siege_Siege_4.png": "c53a87a1be8f9e9453ac7d5f64ff6de0",
"assets/assets/media/siege_Siege_5.png": "8b23d3932e4ab6e2215d614d63fa235b",
"assets/assets/media/siege_Siege_6.png": "2e0fa476eef839a0310b68177d58b38d",
"assets/assets/media/slash-or-pass_SlashOrPass_1.png": "acee365878f932cfa276418fce84c38f",
"assets/assets/media/slash-or-pass_SlashOrPass_2.png": "7ce06b98685a40c0ebb05dade460fc80",
"assets/assets/media/slash-or-pass_SlashOrPass_3.png": "7a627045c5ed0c4da0045768405c041c",
"assets/assets/media/slash-or-pass_SlashOrPass_4.png": "9a6782d7320187d4cfa25454c4b83ff1",
"assets/assets/media/slash-or-pass_SlashOrPass_5.png": "7ea72505bb12aaa42c0cfc7dacd0b62b",
"assets/assets/media/slash-or-pass_SlashOrPass_6.png": "1df5cab42a369fc5e754e0ce6e9e1d86",
"assets/assets/media/slash-or-pass_SlashOrPass_7.png": "e363b56cebcf5882d62e69e0b513012c",
"assets/assets/media/slash-or-pass_SlashOrPass_8.png": "2cc0a8dfc3e14954218144b3687c85f1",
"assets/FontManifest.json": "c75f7af11fb9919e042ad2ee704db319",
"assets/fonts/MaterialIcons-Regular.otf": "44837cafece46313b9c2e89865f1ceeb",
"assets/NOTICES": "18bc8437a73162ac7d843e4931c16054",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "be16fe2f037b8b671286c42afd295a65",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "b2703f18eee8303425a5342dba6958db",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "590b983b1cf69c41b08759a5e06c4dac",
"assets/packages/youtube_player_iframe/assets/player.html": "663ba81294a9f52b1afe96815bb6ecf9",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "869f66160ad39c7b5d4bc88d7730e485",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "267bada5ed1e515f9dac26d8cb368bb7",
"/": "267bada5ed1e515f9dac26d8cb368bb7",
"main.dart.js": "2e8cb8be42e8446e5f56ec2ffb59c2ca",
"manifest.json": "7d2a6d1a489e59f33646f2b17639acf5",
"version.json": "5f9ec46b0d44f46c6195e8eda61f70a1"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
