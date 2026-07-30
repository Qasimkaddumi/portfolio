'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "66791496f32c386e81a4aed690eb0bd4",
".git/config": "3b26bd57027514714c44d36668a73735",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "0d56768cc49513ddb4382e11908b252e",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "5f75ee44aad3c7fafc8302e82bcdbcc5",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "37b49a08694ad563ec00ee1b9e700f9f",
".git/logs/refs/heads/main": "37b49a08694ad563ec00ee1b9e700f9f",
".git/logs/refs/remotes/origin/HEAD": "a674f1888814facd27713304b614be51",
".git/logs/refs/remotes/origin/main": "25100a1e204af2970969e1955d53f439",
".git/objects/02/d472b7c341861934360c995a6e9ae5121bdbf9": "03d1b4b4ec4bf3e82c10f7e5fb52d311",
".git/objects/02/d4d581eb0da107d24054e1c29b6f229b3d8602": "4c871675b3adc3a0989ecc15365a924f",
".git/objects/03/62e12f0d5fca84557e6d89c1dde5b137a7bae3": "cb97a74c99fd184d513626f5acd8814b",
".git/objects/03/a0c855cbcaaa466ec08e6a2100f2eb55708412": "cff9a2e31b3878cac9e7cae0e5a26bc6",
".git/objects/05/abcdef5af953f3566a0f0559d3175612f228fb": "41b2cf6d1b17cb0217cd925fdfe83cd7",
".git/objects/07/0d0ddacd73f35eb683f6d426a6558707e77304": "705b31247116ec580ae2bb24c8e198b2",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/08/83778927b2dcdc91524d942f8a55807cf4c1e4": "4627226c6173aac2551c18c40e568708",
".git/objects/0a/7250d71a2a11f8269d7bf05d22e239c6409f37": "c67e30039bbac070d3db44a1199445a5",
".git/objects/0c/d4cfa15a8af9abe30680a649c5056f40cb7a15": "7391233db364eb123fb9bac618cf82c8",
".git/objects/0d/1986a922a89682e812bd0f855cf0ecf4f06f97": "b2b91d86dc6cbb8381244a8bce9bc7b2",
".git/objects/0d/9c3eb70255ed9a11348beec266ed59d4edf615": "45883d98982cd2e28b3c3121175c47ca",
".git/objects/0e/e0bfe193a2e1a0fb30b8ff7e4661fedf6a8dc9": "d7026a4bc2891ba2e1a1ae89739a9f37",
".git/objects/0f/e49f2cdf7b20e240b3b3d8a4fe9e6ea2c919f8": "fe37e29b669a06d55535929ed1112379",
".git/objects/0f/e7932d7c9a818100b9eed26a55225253f5497b": "1a4ac3ef18e54d24454501e9f945760f",
".git/objects/11/80d7d76cf95ac59213af0053abb17951cf5c21": "bf691435d7cf628e8fb82b52df0f423c",
".git/objects/12/50cdd4df1da97b6687b39d93bccd268a76baef": "b870cea1d9acc8014c7847c62d59098a",
".git/objects/14/96efcfd6bb77db3d93cd16d469f076a6d7d177": "8166e0c3bd10e8479fc6698e013fc2b3",
".git/objects/16/d10308e906f70306bf8b754a9dfea4cc66fb4c": "fe12c95104be8f77595c6e3f55ef051a",
".git/objects/1b/4014324a2f816f0f9cc37913c48fb63b3cafac": "bb656d10e77854a3c5dd48893e5af66e",
".git/objects/1d/f756aeeb5f3216d752f9e46d779533e421373c": "7d375e64394319a1fd4b2c09b3f52951",
".git/objects/1e/26d61f8c074da83f4b7bd52d1ca0f2458b5e59": "1d3dec66706996d11e3fb37fef71763a",
".git/objects/1e/6127f1f83fac40632b410722dc2cabfd0e5c81": "1099d7f7f8968f497a41994b81169aa6",
".git/objects/21/0eedbfa6091a07495f5411eee07b6be53e82ad": "33fd8a01b8a017f9b184f490e6bb7b5e",
".git/objects/23/464817740bdbdc7f1f347dda0d7f5e2acbdf54": "f5658ea745bb4177c077251af43ae3ae",
".git/objects/23/695c1d050c1e16f17bcfcef02ac1b4b9d10267": "5e2afa5518f1a17a52a0172a1195da34",
".git/objects/23/968985bfed3c935bb6f69d59bdf0802131c772": "cdb58dc3dfac502d5edf48c72cf24bce",
".git/objects/23/af8ff07ca7a3fbf12e99965990b52281f47c3b": "3c55c777b09de044870b82120bb823dc",
".git/objects/24/4f2c72751ae5373c29822ce4cdd5a44a3db613": "a16c05f6e0b80c7cb8a80b1108b0387e",
".git/objects/24/c781241f510aaacc40a68f267b22f76cf9ccf9": "72c835c216925309f1338db5f373faba",
".git/objects/27/7600b277a307915f8d6972aca4c2ba34353d24": "f5152418649644b373c65f51e346ee79",
".git/objects/28/3eedf3b7b36532787e78355590fbc8276224bb": "5e4ace12782c6c95fca9883774e3249b",
".git/objects/28/6177beeb88ec79e4988002ef37d0d1104a4927": "aea4907bf8a1d115872ce633fd953813",
".git/objects/2a/d957729e96d9f29fe948315a8fb8334aec5280": "5bc794073c1f26cea461379c38843eb0",
".git/objects/2c/2ee57f3e32617406e1c3ba1eb91c723df3097e": "32452e220c2fb3e95d370eb52e7b3016",
".git/objects/2c/eb8566de1b971902b8959a90ebc5111d23e266": "1a27dc74792820cb7ccd711662d45226",
".git/objects/2e/97885ddc758e5e9a019bb9d5ca1bd88228b9ab": "0ec441c579215a269531ec78a945f929",
".git/objects/2e/a0a7b6c3ae2d55c2b680f541a83fee175dcbc5": "beb7e0d880648278c1dbb473ff494429",
".git/objects/30/8bcf338eab36b19bd1b7aafd08cdcc21f46c28": "6474ab714fa31b441c7bb1fe1ef7b79e",
".git/objects/30/b923f9d59a34d9b7eb12e9b13e989a3531e3ea": "47d04ea91e020a02ccb33c8a7888c359",
".git/objects/31/a78adf37c02c8269b06f74653a03cb6a2dbca9": "fbf1a0bd70b8208199fa135f0f4f88eb",
".git/objects/32/555749cb07fba1e2d2478779fcfe6a0a2ee928": "1bfe53a870e0c0afdba8fd2029f7c041",
".git/objects/37/b2fbf7d903461fab4b15a26ba9a07470c1ed01": "8cf78d406646745471712038fbd40f38",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3a/fb9def331b4b7b5bb34981eb80a408f539ca7c": "b96a058c403a49d415ddc0becea2bfc8",
".git/objects/3b/3a0288f614cf7f97ad83f75b896a162b52ba89": "c26768d00e589a02e70b21940796bd44",
".git/objects/3b/875be7d376a3d1a3b1ef5f17df70615a4d7338": "586818be44bf5ef76bc4939cf98fbbb0",
".git/objects/3c/0752406021384d56d530ffd442fa563bef37d4": "98d0c911f3da377bc2c0ab95b5549c8c",
".git/objects/3c/81794e64104c2efbe62b82359e3fc653b3331f": "cdf0a6a3f1c0ae842bd000091c3ac113",
".git/objects/3d/6c13d70fc4d3ba6ad0228195a9ee823c1c8b4c": "94d71dc0344cad7e32bfbef3cba9a449",
".git/objects/3d/7caae4155915bcffafa085ae92d6651981f6d8": "18995c71594fd73cdf6c327918a5eea4",
".git/objects/3d/a3fda15de1017f1c03fda57f99589df4a97626": "6054ccac83875d5a297a64634d39bc48",
".git/objects/3d/b52f884d642dc9c69d37be086c8fe1255a678f": "c55f7e72b417daa83bd44c12fa6aa0d9",
".git/objects/3e/086d9d1f0cd7b125ccf9d82c2ebbdd6277162c": "e32b67129496353c8dc1677cb7cca8d3",
".git/objects/3e/f87008af31bb62aa0ae43042a718e202552053": "2f2bfc71ab303059221d20670aa04689",
".git/objects/3f/3427aa756ba3d6b2907381681711f0362c1786": "66601272ba24006f4b3dc314f93a62a1",
".git/objects/3f/73dcc7570044a50b06943612136ebd8ad3754a": "2b3babe0b6b56c9de2d923aecd744753",
".git/objects/43/1a9bb28a3bab58003a5f0405f9abc1495ebc71": "97f91da9ec19a9308d3693175cee26b9",
".git/objects/44/15350443dffa3bb1a37267beb845816227bbf5": "54faafea1bc607d8069fba046ee9b5e6",
".git/objects/44/5edafcb2b3eb2648c20ca4bd46c9c6e41d4898": "edbc4eb70970cc862ea155fbbebab327",
".git/objects/44/bda11a868a9b84caa43e1fc440a62b81097440": "b43a9dbf978ea6619774b21ea4cefb5e",
".git/objects/47/039e034071aa64874409d3d8920edb5707321f": "62c1632118f36e6d106a854cecd8552d",
".git/objects/4a/34121f3d2089e777757aebfb3bf3e1ce65b2c5": "a6939e1fed9f45933cef85029f646943",
".git/objects/4a/5026ddca67b1e37b50827e1b0e813fa57c830f": "868448afee7d226e8206a7a0e07068cc",
".git/objects/4a/c8daec04196a993377a2c2b20dffc4a49ea976": "18b1a48a7885bec46ef50e17e5b53f99",
".git/objects/4b/bd02ae4f9a9017a68b0c5530255b56e05f7875": "70a1838d17da8ebb2fc5742fa0686f03",
".git/objects/4c/5bd2de20a79b92bfb56e1862d01eb64f3d6912": "c91b5101dfadd3667b6211287d49c03c",
".git/objects/4c/73a0e1f5e12f8a75e2d00b5f39b948e3a8e270": "7a81e248f0d7e551fb412ced3a4b67cc",
".git/objects/4e/2d9f563c9ff527d5143033f43c1af9988f4d9e": "505394f0cb9fd8aa9aefc23ad9bfab13",
".git/objects/4e/b67c008b1d4754d96b4c93e2d226ae1b1fcae5": "a72c7f1115b50787c412bb51fbab69a3",
".git/objects/50/0830d156bdfca480a62a32369d420d5ca35df7": "5dc0b421045bfbdf41bb1e4fc5934fe0",
".git/objects/50/d4c7881783999d6c5fc191ca8d1d1495b0c610": "2d59653fe68ef5d02d025149c3fec56e",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/51/80944dffef15d16e3804bdff0049f4a61dd84d": "df41bd87dad4ecf813d4796bf51d6dd3",
".git/objects/52/15fc2306f159553954ffe4fafe6b9511936051": "18912ff53f19440ee292354c49feddf1",
".git/objects/54/5bb612e669907cf0ad7cc1bc9a8f6bd3fe631b": "67d41a02b22ea43ffc021d3423d7760b",
".git/objects/54/ba57bb53c16cf3c7d064cacd8afabb660b7983": "8464c14ce635ba24744963004f565128",
".git/objects/54/e56ba8b0946f21571c230b888703a6a200534d": "117890d84b0acb61429f06f81312e709",
".git/objects/56/8ef6686780cfbce1690b7cb7d8d99e42520346": "f21f3cf9e48ad2eb05a13c2cb810a288",
".git/objects/5a/7dd56143b5b724346526758dbac970119c27b3": "62c699f03b6ab0413a720fd4fb11f60b",
".git/objects/5a/b609d8991b6b5236890b095b63f7d8a07536c0": "8bfb76be8d1bd57a2e40d5ae2485af83",
".git/objects/5b/32ecce749acd4f7a4bbf2552c0eaa3f9a6ae36": "015e3529eda9bc7ae4f34403fb3f1a26",
".git/objects/5c/015b15044f07bb5a6dfbeba9cafa2c9c5939fb": "a68970e00fda25b709c267e65bfe6ffe",
".git/objects/60/43d287346229d3e5d65fe340fe0bc7415f13eb": "06a762bda8e787ed464984c62683119c",
".git/objects/62/58964b19dde3bba30a122d73aa3ae7c755680f": "5da0719b8bf013565ceb69bb388a94ad",
".git/objects/62/b87b5d74302c7b6be3010d03bb3cf236397eec": "c55d9ad3b2ac835662903881a86b6242",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/68/9b64bce2b89d87adb187b35761a18a6bebdb0a": "44869638dccf64ae2c465ab410301622",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/70/0d3e154d4eb9f478ea1343b57dc9cb45718eec": "07542c38a353562dcc8e12eb50a6d640",
".git/objects/70/5408cba5e91b9b39f268be6434a38dec8283bd": "243927f4090f3cb96b00308dff211921",
".git/objects/71/74f72cbd4a48f0115db77ac7ca0173ea616b07": "4dca88ae4a57a6b6c20b16ab3bcd2105",
".git/objects/72/14914b14a6246d114b0b4ebd96fc6ba46dba26": "d965a7a78f4e18fe55b54adcff120cac",
".git/objects/72/1ee7e71dc99d18965b8a84adbae766cbf4e5c2": "bdf0b1a69128d83153cf63725ffedf61",
".git/objects/72/724255910ed933643192d14751de95979f0a47": "ec23646994ca2c29792536a89b42c888",
".git/objects/73/e55a6853b7b86a7229df330b073fd56fafccb4": "8d04e186d21cb83a7c3a4e92edf8ca2e",
".git/objects/74/a79154c6e839becbaccf206d3470957e95133f": "176a5953982d4f47b0d429db53e43ee2",
".git/objects/77/358b884b6459fb9ca2c2f579c5c036776cd49d": "f75ccb1744dc3b3397ed4aa774d6fa87",
".git/objects/7b/f8721d07d8cefb814068c2cdf84e64aaf2650c": "7fcc132da4e22da395c5181789afc3fe",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/80/6e9494440658fe3f74888e0e8349dcaf7acca4": "e28537b8e1183599a48569a0a5215158",
".git/objects/81/8ff602ccd84ac12d2a1e593dc420d9392ea73b": "32c81f47439f171cb00c510754d5cfe6",
".git/objects/81/c1d60009ad5ee5d9a7807ae9bad5447adbcadb": "a2cae2680b6583c99dc5043771eee039",
".git/objects/81/c636d745aedffd2c78565de6aafc45adf14750": "ba045eabfc55453d2b803a25982869bf",
".git/objects/82/039646eae58381941a128edf3dd254c98a2961": "ba71a4099c57c699fe2ac9b609735b8e",
".git/objects/83/f52a56599c8ed6c41fc5613f8509272f147856": "896cb82f8f4dfb6af41069ab5ef129ca",
".git/objects/84/941397fbf03905631a5a51f82201c0d1a940c1": "7964336ae871a436def82ec8617274e9",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/85/ba3f49e2dc51ba65c71d83619adde752fae156": "b02fbafc9ba0c49429be18eb2f6d49a9",
".git/objects/88/348de3631294728b347ec0e27ede1f128225d1": "568332d2d7afd4a7fad78646cbeffca9",
".git/objects/88/52c1f31c3238da15ffd4c7921a3ccf009cf16a": "35568e0fccf598b63738dcd794aea84c",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/89/918d73a3ad6afe9daa7d4ad4f9b89e6cbb84ae": "0f62c3704b4650f1574b4dafd74dc732",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8c/3429104f594687a006fc4cad2f7563b9c3ebae": "5e9bae77aa9bab92d18f562be92a2e62",
".git/objects/8c/40345e6abcd7b46fe947589997ae848b26fa90": "13cc5c631f84f8f0d16bd12e8b9d67f8",
".git/objects/8c/f5a58b9152a0c1cbbd8865c744571f28759197": "fb77620a913f955ff3a222d861a1df4e",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/91/126142556beacba4a120c9c662450c10a5310c": "8d4f8aec982ee170c6e13f912e1cae71",
".git/objects/91/caaac726e6c1b292acdd70cfd6be8448fbd2ca": "2fc322c81bac94267ec5f45069d5c4fd",
".git/objects/93/476a8232f92f94ab9e5cc31f268fdb581b7c97": "9716797c0c0c5bcca67ab0a466d710c3",
".git/objects/93/97d1b1a9ab2a0b653ea0aef1f1036792f240db": "a5c36c52efe291c91c53768a04aa07da",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/94/f035353171957bccb0715ba0b927c4c903f6d7": "b32b69b6ea3c82ca47eade96be709eee",
".git/objects/97/2a7cea14e7cf433044c636e257cb168b3664c3": "d40a94bbb2d8e40b1876cddb07d832be",
".git/objects/98/0db4612a15da6e7eeda471fdfc15af3267fee2": "8684a5d272b305ba1234c55fdc306fd8",
".git/objects/99/61e1b1d20d535091df18c595a1f78337007bfb": "713dea51e663a619f6f16d4d4a4a2295",
".git/objects/99/7a53c56c8f9a5f3e67876b84cc1a954a61fa67": "5cb39e1c923da74bb52d1da43a834c33",
".git/objects/99/7c584e69650d636db831e1c031c67eaf8e90b0": "e24a9527d87e78c2cc942c1edb9e0dee",
".git/objects/9a/1c737ca6d12c792f7f931784e833ad3813b662": "c115886edb7e3532fe3ee012b802d440",
".git/objects/9a/5ce6bd8e9587e295f683c42c6702a017f55353": "ff3365b2b45c648011805680c4e15df7",
".git/objects/9b/ade87aac2c60d126853860d0a3cb49e3a8466d": "a0d047c9217f256f8245793ed06f9947",
".git/objects/9f/f972fa94bfca3d5f6db47a11f11160d2f69afa": "db509f614bca96e357dff2613857b0c6",
".git/objects/a1/e16071c06b80217725da8a300b01a28e3f9c51": "2eec7f946131f85b27468ec2ac406f75",
".git/objects/a3/f64a58dcab223471a3022901d03d3b05a91147": "98d57128fca8f813dcebbefcdce32051",
".git/objects/a4/ccb6665b311ea87a0f360195a3486f6d4e6192": "9bcab4be38acc5009a334b6d6d005491",
".git/objects/a4/d9002fd0d955a23a7e3258aa8989e08cace237": "d018beff37fe6a2fdc01c632d8ffa4c5",
".git/objects/a4/e3a5eb10cd28d023e7ed39d5bb7bb96cb75af8": "11452b158e1c4ae0bca1c039d1001d93",
".git/objects/a5/4f205fa4ae08e69dd6e4685f8ca3903d964061": "29f5bf40d767488e2c958cfc6db5a6f4",
".git/objects/a6/a636979b01b23d85ec88fa60ef4db6b10e4261": "e05ffc7a773c549d0ea5b27e0701da02",
".git/objects/a6/c3055f12bcc4725a3229161be7826097def933": "69565f21ace299e1ef201f33aa76b50c",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/a9/fd1b4f74fde31fac7d7f57dcc7196c5da9ce10": "1758b8de287edb09a0dfbfb462f49291",
".git/objects/ab/4db94e71a33fadc18e17d730753d31e6bf0e7f": "358aa99e1206ff87c6e8b7a8015ec22d",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b0/970349231cee6888e7c5254c68b37f4266b832": "739893a2dea1d001379c9003f83e04ba",
".git/objects/b2/72856813073fa11620e65892b8c0c13d84ed39": "8285d740d25d56ef0c717f3a553600db",
".git/objects/b2/902a342b514f6ec5c05c7fe17ee074b1416f33": "29777c91de2fde6a014f96206c8b748a",
".git/objects/b6/a22b4e98329852f38f73bee069012f6636418d": "3eaa9a7f5636efa13864fa2dd9434e45",
".git/objects/b6/e191fe84d00b05e9cdd42e9124e28a4dc12dcb": "984709d11b2db1ebacfec0043c95ab65",
".git/objects/b7/160f53859dbdc601047972af077088480a95b1": "438b4d66b34a784ade1dac0933d12e38",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b7/50d70bdc6b705efc693e4aba05714515fc9594": "874309b73fcad675effb10b68617369a",
".git/objects/b7/9b27e0c200a6b27256faa80ce855943c73c45e": "b6b746786134b358c070bf55c51b7b61",
".git/objects/b7/ceff5589dbbff383c8776f10546dec3c784c87": "02e093b1b742f27bacf7f233913d3a98",
".git/objects/b7/ea133792acf54cf10b6f1af1b3c0c9b4ca2eb1": "a60c2ff87a5f1c15b92bde78e8f3ad42",
".git/objects/b8/7b3529ebe19549ffb4807b06cb1be98bf23d3d": "0bf35541035f5a0725324dbc6cd50887",
".git/objects/b8/8f00758b36c5c0ae0ed59deb83334ea9706232": "c612caefd88bcf6e51d7d3bad1063d4f",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/b9/c095b2be2250eb604c77a2a6b6fd99331f6a50": "ae184ff9a3f4b71ed25ebe9dec3df9ac",
".git/objects/bd/26f2f039080e4530b369d7cfa470c5fa384c41": "fa47d3d60ef36b2da6cf7e0257f85bd3",
".git/objects/be/9a2e5ab7bc067b1972b9bca372e19794412f67": "2e1a2b22f26f5345f6cfc9d827cd7910",
".git/objects/be/fbd2483f91bc5cc16edca76f9a8534b51ccf94": "df09c7e9860f64ac54e13da0f34a5aa7",
".git/objects/bf/4b04d2afc9167c19108acd4a9afecb574a8d58": "d677fec083e8282b74e97c59ce09f105",
".git/objects/c2/2bc6b2bf5d8673bbb10e33f0bceeab2b1aab02": "701228ea7897165b850eeda331248e16",
".git/objects/c2/67ecd4855980e309520cb912b876f385de20e7": "48acd0fbfe6c5940ec46dec85092343d",
".git/objects/c3/758a12dcc5394f79806f5e88ae2497b840f6f3": "f658786b5d94942579872f7a902234ed",
".git/objects/c3/e8610230de38b293d0ef64ca43539d9fd8ebbe": "702144798764516fb36937e21795f9fe",
".git/objects/c5/795ab2059a914e2e47167e8dc9ba653910fa91": "3eb56689527a06ff922b45863548d5f0",
".git/objects/c5/7a4ac9c864e5379739feff38cc7f7bad9f1a71": "515e9a1bea8212eedddbf76d7c24cc4c",
".git/objects/c6/592d22c2cc68f83c1a31941580499ef053cad8": "279e5e0aa803e6665e1ba92288bb30fd",
".git/objects/c8/1e4ac0d718cc19aea4148556f5886f626ed7f6": "c0cff80a72d3afba7be2b1b4fa551838",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/c9/b579400b9794df669a5788aefe56d17bbab506": "4e02d2a91e90489079d7fa535b55ed10",
".git/objects/cb/39aaa4eb8932b20927f8f294321c8baef6e2df": "d363839cfc40632cbba19fc967ad0943",
".git/objects/cc/890c401abbb252d3d27dc208ade68e292449d4": "c6b83a83cb48b305e92f873e3be7936d",
".git/objects/cc/a3653b0e31d780bebaf327451cf65394954cdf": "664a41152c32ae7af05b81142fc55345",
".git/objects/cc/aad6f51a4c3c5402ca21a30d814cc26f0d7c05": "6a51576062681f7adfdf9ece931b37fd",
".git/objects/d3/8b1f5e16ca993fc6050d44b8ea28effdb0bb3b": "ac70ffbb40194ebb28c19a4e951fbdd4",
".git/objects/d3/b196beb9a128214626ed478911ef377949e029": "077112930a2e8c9e5034990d4d26e7ba",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/fb40f808e34b8d182ad786c8ba28a824dabf3e": "546286057e097160bfeee692ddc3a7b8",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d6/ee81d50b2e18546d9cbda03856df54d7948058": "fc135d45f904b5fbbb26f514e07e542a",
".git/objects/d7/872ee7853fe284157b9f664c366f484afd805c": "717a16f9407d200794d3de0228b86be1",
".git/objects/d8/7497035f0f4c09a01b3fdb64d34e423debd384": "c0eea64aa8cd25faf79bd0d085ab39e4",
".git/objects/d9/3306d5d38e58a8ce7b4bcc5704763f4ae0f51f": "ca7d6d8ecf6048f184f1e63e43a20e33",
".git/objects/d9/44ce35edc1eb95d166ff85d949a77f6fba0597": "ef5a9691338b757c11d286ca6fe25547",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/dd/566f82622b204593c09116fc733ea7cd605b69": "28a2333256cd9afb1f8e1f6f6d5f9836",
".git/objects/de/84d4ed4420deda361b5ca91b7798d28bc67ea3": "385e62bd74ba0a229a5b8b98593888dc",
".git/objects/de/e5d95ce60f1ca64bb06352d93102dab93d74a5": "aaf19f761722524ab1cb74f77eb9a985",
".git/objects/df/24bf20d4f497a8aeb770e7bcf35845a46693a3": "88e114406ba77bebe4630cf9cbb7cf51",
".git/objects/e0/0564ab6525987eeaf2c2d3945c45ec46396396": "172ef0fcccd33610947b457437f597e7",
".git/objects/e0/9e09b2b491b874bf90a812787d72f33081365f": "606e7498a31a16382ccfc25be431b9de",
".git/objects/e2/093cddc0cefbd96d9bb5d77fafef08d0a73712": "41a1683e15246409353bfcca9268c799",
".git/objects/e2/28edb876095fed2f58ca6abb5df9a1aabb2230": "a3a9113481a933c06fec40c64e88a7e8",
".git/objects/e2/7481d778dca8d6ebfd0813f7bbfe5806ed25f6": "35e1d8d7dae063636e51310f91e963a8",
".git/objects/e2/7aa23fa8810f465b857da6e0445e90efdfc3ea": "4307e18868fdc4b593314cc4a352ba78",
".git/objects/e3/c4938291e0f24fcbd9e40db87b46d1724233c3": "01e819210e1177dd95fb2c0293f6690e",
".git/objects/e5/1ec81433e88600f0d0b657f84685ef65a38e72": "db44e7cad198dc8969769ebaeb8e8821",
".git/objects/e5/21452e8aeb3ad951c91be3a0da9bb8cc0bbc3a": "791e1593aa63cf7adec29a0fc7f4ce3a",
".git/objects/e5/d2929bb4932fbd874672f3c2441a26d0acaef3": "a80db8c449692614c753f83ee411dedf",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/e7/17f54d8a977242b98a8b6576d113e2b17d3e74": "cc586df1751e2ba4cec6b4e9253773a4",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/e9/c9ecaaa1ab1486884c20490d45d553c3894c82": "930f3260d959fd8737cb2795c53d41d5",
".git/objects/eb/987031366468541c8ff5b3bbdfb4fc9a8f084f": "546683c03122f11e36974ffc9d2aecb4",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/d990a6b4a972cc2a0a4df30efc171244d37fe2": "404db3c3f07afc16a33b1b586b253d95",
".git/objects/ed/fc3bef793aea758b3fd21e50157dba9d7f3735": "801a6501af2576a38cde1580bc76fa0f",
".git/objects/ef/9addd0246c5c2ca0ae1c543d03a721431e76e5": "a28ee52f5780d9d3dc53a71fb3f8da58",
".git/objects/f2/469e7e4203ee7952640853fdaf5782eef83008": "1b7d0234bb83f93581a5e5f11c9e25ed",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f4/8d40479e995b9cf07570e339abc8abb60f6f4c": "8b2804f9e279501c695e4dce5047a2f3",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/fb/8ed9080392bbf7155b03aee41b7405332b6246": "d91475a420701b8c4569f5e412f6a2c4",
".git/objects/fc/3783f775ef93469d7e73e67c440aaebf057d7d": "b9c2e5bab2c3cd89e2136bb85fc71f37",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/fe/0b3a57916fd7dcb9f9d05d5c107222bd406e30": "3444f1b66cfe27cb39a4acdeebff834f",
".git/objects/ff/c12333e4c40c5eec23a5e7c3416ad03a06d2e3": "7be4d76fcf28ef73ac972cb4a72d7d18",
".git/objects/ff/c9fc159a801981af8cfbd2dad05b64a9125a60": "84eed537c83972b7729afba87a00dcad",
".git/refs/heads/main": "df8be2efb3ccc1b2c87b244aaa61fc1e",
".git/refs/remotes/origin/HEAD": "98b16e0b650190870f1b40bc8f4aec4e",
".git/refs/remotes/origin/main": "df8be2efb3ccc1b2c87b244aaa61fc1e",
"assets/AssetManifest.bin": "d33ad0f58faf89d1246807a3ea9659eb",
"assets/AssetManifest.bin.json": "d40eef1da87e217f867b3d03fddffccf",
"assets/assets/content/portfolio.json": "fa54eb93e65432708da81f1a40a5e492",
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
"assets/assets/media/fajjah-Servival_Fajjah_1.png": "ede8f2fd328e8b8ad965a5fd9fac4273",
"assets/assets/media/fajjah-Servival_Fajjah_2.png": "6b3bedfe1f9cfcc875f6508af59424b1",
"assets/assets/media/fajjah-Servival_Fajjah_3.png": "e271af86c406602598a5f8b5cc64d315",
"assets/assets/media/fajjah-Servival_Fajjah_4.png": "76f41740da809c1e054d646919117f59",
"assets/assets/media/fajjah-Servival_Fajjah_5.png": "8bb9d165297726dcdcf6240ec2b7793b",
"assets/assets/media/fajjah-Servival_Fajjah_6.png": "2d877a949e8e3d10b692562cd2c7fd44",
"assets/assets/media/khalf-al-abwab_1.png": "11e350fd2ae37f2c9986c08de4217089",
"assets/assets/media/khalf-al-abwab_2.png": "431e804548180efc4d2a562e5e5591dc",
"assets/assets/media/khalf-al-abwab_Game_icon.png": "a7592ae3cc1be3b2b74b917718c93cd6",
"assets/assets/media/khalf-al-abwab_image_1.png": "a5d4bea38210c078a47ed766a0dbe1d0",
"assets/assets/media/khalf-al-abwab_image_3.png": "02ca5bb06cc33d3fd7d763567fc1c467",
"assets/assets/media/khalf-al-abwab_Screenshot_2024-03-07_102447.png": "02781a29cc6eb82e73ea979d6f001707",
"assets/assets/media/light_click_XSdmSR.png": "def20af5ddfd4b684e8a88d875056e97",
"assets/assets/media/light_click_XVJYrR.png": "566c49a0587893fa629ad608de5a4236",
"assets/assets/media/light_click_ZIbhCn.png": "22cb1e9025d9a519b104c4f7debc4561",
"assets/assets/media/match-it_MatchIt_1.png": "bf61f0f9c9b96b1f6f0eceba93173f52",
"assets/assets/media/match-it_MatchIt_2.png": "d991e89b2bbd2c0249225334491a47e0",
"assets/assets/media/match-it_MatchIt_3.png": "906ce916e569084002f72e89647dc04d",
"assets/assets/media/match-it_MatchIt_4.png": "66207dc2f69e671618325d7e02cec688",
"assets/assets/media/match-it_MatchIt_5.png": "1fc99b6728691070f96adabc2e4ca9c1",
"assets/assets/media/match-it_MatchIt_6.png": "bf61f0f9c9b96b1f6f0eceba93173f52",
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
"assets/assets/media/vyltic_Screenshot_1785406314.png": "6a443bb1d95c57897c12d44c46a72642",
"assets/assets/media/vyltic_Screenshot_1785406327.png": "72c9300d3b81060ca19605113183e283",
"assets/assets/media/vyltic_Screenshot_1785406347.png": "b01ae567badbf66f5d9eaafca9d09ed7",
"assets/assets/media/vyltic_Screenshot_1785406351.png": "5210cafc94053f356de2989eb75405a9",
"assets/assets/media/vyltic_Screenshot_1785406355.png": "5eb2dab617ad3d7f432b46dcd648fd0f",
"assets/assets/media/vyltic_Screenshot_1785406361.png": "d7a6854c8b48d5f9148eb4ab15db316f",
"assets/assets/media/vyltic_Screenshot_1785406412.png": "dadb54689e748afced3879d3a94ba311",
"assets/assets/media/vyltic_Screenshot_1785406489.png": "b48768641f3cc5d9492126fa7c05a6a1",
"assets/assets/media/vyltic_Screenshot_1785406494.png": "4b68ec74690b4fa919e2439228975053",
"assets/assets/media/vyltic_unnamed.webp": "2f120524e4a02e5b1c8069d2b9f1aa87",
"assets/assets/media/vyltic_unnamed__1_.webp": "e9f02c72470bb6349b3f11f6c6bf9d02",
"assets/assets/media/vyltic_unnamed__2_.webp": "9eb0ec8ef6471e196a65c668acdda1e1",
"assets/assets/media/vyltic_unnamed__3_.webp": "9f6d704d53501e89f7df46c3d7303184",
"assets/assets/media/vyltic_unnamed__4_.webp": "79599253ca1a331850404852bc504464",
"assets/assets/media/vyltic_unnamed__5_.webp": "991a5a790f9ce19dce3c5ce5de8b9fcd",
"assets/assets/media/vyltic_unnamed__6_.webp": "640e6d976f9aadae3e2a6a79ad8ab7e2",
"assets/assets/media/website_icon.png": "c3b4f261a5bfc5393011c914b59dfc8f",
"assets/FontManifest.json": "c75f7af11fb9919e042ad2ee704db319",
"assets/fonts/MaterialIcons-Regular.otf": "9743c0c2c4c6fd732365a64809312d66",
"assets/NOTICES": "045032ea207ee665c399ccb9c8d848aa",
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
"favicon.png": "a6030d6da2ae7f72754c4ea8c999226d",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "8b3b6ad07def6adc1a5892f4c0838677",
"icons/Icon-192.png": "2951915a60724ad4f86a0539aa1be815",
"icons/Icon-512.png": "fe33f729239a3876fa049001be6686dc",
"icons/Icon-maskable-192.png": "2951915a60724ad4f86a0539aa1be815",
"icons/Icon-maskable-512.png": "fe33f729239a3876fa049001be6686dc",
"index.html": "c29fdb8a5037ec625a4e0d1f9a73dda5",
"/": "c29fdb8a5037ec625a4e0d1f9a73dda5",
"main.dart.js": "e842e48fd844c5b03dc4003eb2e79bbc",
"manifest.json": "a38b6ccef3d265e554e3378cf92b1326",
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
