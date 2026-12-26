// Translations for the static site. Japanese is the default HTML.
// Asterisks mark the two hand-drawn underlines in the headline.
const translations = {
  ja: {language:"言語", auto:"自動", flip:"めくってみる", reset:"表に戻す", front:"表　bookshelf", back:"裏　本棚"},
  en: {
    language:"Language", auto:"Auto", brand:"Word Shelf", main:"Main navigation", nav:["Overview","Support","Privacy"],
    contact:"Contact", policy:"Privacy Policy",
    home:{
      title:"Make flashcards from photos", description:"Build flashcards from photos or notes, listen to words and test yourself with multiple-choice quizzes on iPhone and iPad.",
      label:"Flashcards for iPhone and iPad", headline:"New *words*,<br>your own *shelf*.",
      intro:"A phrase for your next trip. A term from your textbook. Turn photos and notes into flashcards, then review today’s cards whenever you have a spare minute.",
      actions:["How it works","FAQs"], guide:"Using Word Shelf", heading:"From first card to long-term memory",
      steps:[
        ["Start with a photo","Tap + on the shelf to create a deck. Open it, then use the menu at the top right to add cards. Choose a photo and select the words you want. AI can suggest what goes on the back."],
        ["Flip and practice","Try to recall the answer before tapping to check the back. Shuffle the deck, swap sides or listen to the words as you practice."],
        ["Review tomorrow","Try a four-choice quiz. After your first correct answer, the card comes up for review the next day. Get two reviews right in a row on different days to mark it as mastered."]
      ],
      alt:["Language and terminology decks arranged on the shelf.","Selecting a column of Spanish words in a photo of a worksheet.","Practicing tarjeta de embarque. Tap to see the English translation.","Boarding pass is the correct answer for tarjeta de embarque. The card is now mastered."],
      requirements:"Requirements", devices:"Requires iOS 17 or iPadOS 17 or later. Translation and AI suggestions depend on your device, operating system and languages.", more:"See requirements"
    },
    example:["es","estantería","bookshelf"], flip:"Flip the card", reset:"Flip back", front:"Front, estantería", back:"Back, bookshelf",
    support:{
      description:"Help with decks, quizzes, photo recognition, translation and backups, and how to contact Word Shelf support.",
      intro:"Check the questions below. If you still need help, <a href='#contact'>contact us</a>.",
      faq:"Frequently asked questions",
      items:[
        ["How do I create a deck?","Tap + at the top left of the shelf. Name your deck and choose whether to study a language or memorize terms. For a language deck, choose the language you want to learn and the language for translations. Create the deck, open it and tap the three lines at the top right to add words or cards."],
        ["Why are some words in my photo missing or incorrect?","Keep the text level and avoid shadows and glare. Crop the photo to just the words you want so nearby text stays out. Check the results before saving."],
        ["Why don’t I see translations or AI suggestions?","Apple’s automatic translation requires iOS 18 or iPadOS 18 or later and a supported language pair. You may need to download language data the first time.","For AI suggestions, enable Apple Intelligence on a compatible device running iOS 26 or iPadOS 26 or later and wait for the model to finish setting up. You can always enter answers yourself. Check suggestions against your study materials before saving."],
        ["Why can’t I start a quiz?","Add at least four cards with distinct answers. Repeated answers may leave too few choices, even with four cards. If you’ve mastered every card, you can still practice with flashcards."],
        ["When is a card marked as mastered?","Review starts the day after your first correct answer. Answer correctly in two consecutive reviews on different days. Multiple correct answers on the same day count as only one review day."],
        ["How do I move my decks to a new device?","In the top-right menu of each deck, choose Backup → Export Backup. Save the file somewhere you can access from your new device. On the new device, open a deck of the same type with the same languages and choose Restore from Backup.","<strong>Restoring replaces the selected deck’s contents and mastery progress.</strong> Export anything you want to keep first."]
      ],
      help:"For questions or bug reports, email us with your device model, OS version, app version and the steps you took when the problem occurred.",
      ads:"To report an inappropriate ad, include the screen where it appeared and the approximate date and time. There’s no need to send personal information, study materials or backup files.",
      operator:"Word Shelf by Koronya"
    },
    privacy:{
      description:"How Word Shelf handles study data, photos, advertising and support inquiries.",
      date:"Effective December 24, 2026", contents:"Contents",
      intro:"This policy explains how Koronya (the operator) handles information in the Word Shelf app and on this website.",
      sections:{
        study:["Decks and study history",
          "The app stores deck names, card contents, mastery progress, study history and settings on your device to display cards, run quizzes, schedule reviews and send study reminders. You don’t need an account. The app does not automatically send decks to the operator’s servers.",
          "You can delete cards and decks in the app. Deleting the app from your device removes its remaining local data and settings. Offloading the app may leave that data on your device."],
        photos:["Photos, camera and AI features",
          "The app uses Apple’s Vision, Apple Intelligence (Foundation Models) and Translation features to recognize text, format words and phrases, translate them and generate explanations.",
          "This processing takes place on your device. The app does not send your words, sentences, study materials, photos or generated content to the operator’s servers or external AI services for these tasks.",
          "The operator does not use your input or generated content to train, retrain or improve AI models, or to serve ads.",
          "For details about how Apple handles information, see [Apple’s Privacy Policy].",
          "The camera and AI features are optional. You can also enter cards manually."],
        backup:["Backups and notifications",
          "You manage exported backups where you choose to save them. Your device backup may include app data, depending on your settings. Deleting the app does not delete files saved elsewhere or original photos. Delete these separately if you no longer need them.",
          "If you allow notifications, the app schedules reminders based on your study progress on the device. Turn them off in the app or in your device’s notification settings."],
        ads:["Advertising and privacy choices",
          "The app uses Google AdMob to display ads. Personalized ads are disabled in the app.",
          "Google and its advertising partners may collect and process your IP address, approximate location derived from it, device identifiers, ad impressions and interactions, app usage, crash data and similar information to serve ads, measure performance, prevent fraud, diagnose issues and improve services.",
          "Actual data handling depends on your region, consent choices and device settings.",
          "The app uses Google’s consent management system. Depending on your region and applicable laws, you may see an advertising consent form.",
          "If Ad Privacy Settings appears in the app’s settings, you can review or change your choices or withdraw consent there.",
          "Learn more about how Google collects, uses and manages information in [Google’s Privacy Policy] and [How Google uses information from sites or apps that use its services]."],
        website:["Visiting this website","This site follows your browser’s preferred languages. If you choose a language manually, the site saves your choice in this browser. Select Auto to clear it.","GitHub Pages hosts this website. GitHub logs visitors’ IP addresses to keep the service secure. See the [GitHub Privacy Statement] for details."],
        inquiries:["Support inquiries","The operator uses your email address and the contents of your message to reply and investigate issues. Records are deleted once your inquiry is resolved and they are no longer needed. To request access to or deletion of your records, use the contact details below."],
        disclaimer:["Stored data and limitations of liability",
          "The app does not automatically send decks, study history or backup files to the operator. They are stored on your device or in a location you choose. The app does not add its own encryption. Protections such as encryption and access controls depend on the device and storage settings.",
          "The app is not designed to store confidential information. Do not enter passwords, personal information or confidential work material. Take care when managing your device and choosing where to store backups and how to share them.",
          "Unless the operator is at fault, the operator is not liable for damage caused by third parties viewing or using data as a result of how you manage your device or store or share backup files.",
          "AI-generated translations, explanations and other information may contain errors. The operator does not guarantee their accuracy, completeness or suitability. Check them against study materials or reliable sources as needed.",
          "Nothing in these provisions limits the operator’s liability under Japan’s Consumer Contract Act or other applicable laws."],
        changes:["Changes and contact","When features or data practices change, the operator will post the changes and date on this page. Please direct questions about this policy to the contact below.","Operator — Koronya<br>Contact — "]
      }
    }
  },
  ko: {
    language:"언어", auto:"자동", brand:"단어 책장", main:"주 메뉴", nav:["앱 소개","고객 지원","개인정보"],
    contact:"문의하기", policy:"개인정보 처리방침",
    home:{
      title:"사진으로 만드는 단어장", description:"외국어부터 자격시험 용어까지, 사진과 메모로 카드를 만들고 음성 듣기와 4지선다 퀴즈로 복습하는 iPhone 및 iPad용 단어장 앱입니다.",
      label:"iPhone 및 iPad용 단어장", headline:"외우고 싶은 *단어*를<br>나만의 *책장*에.",
      intro:"여행지에서 쓰고 싶은 한마디부터 자격시험을 준비하다 만난 용어까지. 사진이나 메모로 단어 카드를 만들고, 틈날 때마다 오늘 복습할 만큼만 공부하세요.",
      actions:["사용법 보기","자주 묻는 질문"], guide:"단어 책장 사용법", heading:"카드 만들기부터 복습까지",
      steps:[
        ["사진으로 만들기","책장에서 +를 눌러 단어장을 만드세요. 단어장을 열고 오른쪽 위 메뉴에서 카드 추가를 선택하세요. 사진에서 원하는 단어를 선택하면 AI가 카드 뒷면에 들어갈 내용을 제안합니다."],
        ["뒤집어 연습하기","먼저 답을 떠올린 다음 카드를 눌러 뒷면을 확인하세요. 순서를 섞거나 앞뒤를 바꾸고, 발음을 들으며 연습할 수도 있어요."],
        ["다음 날 복습하기","익숙해지면 4지선다 퀴즈에 도전하세요. 처음 맞힌 카드는 다음 날부터 복습할 수 있어요. 서로 다른 날에 복습하면서 두 번 연속 맞히면 ‘학습 완료’로 표시됩니다."]
      ],
      alt:["책장에 외국어 단어장과 용어 단어장이 놓여 있는 화면","교재 사진에서 영어 단어가 있는 열만 선택하는 화면","boarding pass 카드를 누르면 한국어 뜻이 표시되는 연습 화면","boarding pass의 뜻으로 탑승권을 골라 정답을 맞히고 학습을 완료한 화면"],
      requirements:"사용 환경", devices:"iOS 17 또는 iPadOS 17 이상이 필요합니다. 번역과 AI 추천 기능의 사용 조건은 기기, 운영체제 및 언어에 따라 다릅니다.", more:"자세한 사용 조건"
    },
    example:["en","bookshelf","책장"], flip:"뒤집어 보기", reset:"앞면 보기", front:"앞면, bookshelf", back:"뒷면, 책장",
    support:{
      description:"단어장 만들기, 퀴즈, 사진 속 글자 인식, 번역, 백업에 관한 도움말과 문의 방법입니다.",
      intro:"아래에서 자주 묻는 질문을 확인해 보세요. 문제가 해결되지 않으면 <a href='#contact'>문의해 주세요</a>.",
      faq:"자주 묻는 질문",
      items:[
        ["단어장은 어떻게 만드나요?","책장 왼쪽 위의 +를 누르세요. 단어장 이름을 입력하고 외국어 학습이나 용어 암기 중 목적에 맞는 유형을 고르세요. 외국어라면 학습할 언어와 번역할 언어도 선택해 주세요. 단어장을 만든 뒤 열고 오른쪽 위의 세 줄 메뉴에서 단어나 카드를 추가할 수 있습니다."],
        ["사진 속 글자가 잘 인식되지 않아요.","그림자나 빛 반사가 적은 곳에서 글자가 수평이 되도록 촬영해 주세요. 주변 단어가 섞이지 않도록 필요한 부분만 잘라 내면 인식이 더 잘됩니다. 저장하기 전에 결과를 확인해 주세요."],
        ["번역이나 AI 추천이 표시되지 않아요.","Apple의 자동 번역을 이용하려면 iOS 18 또는 iPadOS 18 이상과 지원되는 언어 조합이 필요합니다. 처음 사용할 때 언어 데이터를 다운로드해야 할 수 있습니다.","AI 추천을 사용하려면 iOS 26 또는 iPadOS 26 이상을 실행하는 지원 기기에서 Apple Intelligence를 켜고 모델 준비가 끝날 때까지 기다려 주세요. 추천을 받지 못해도 답을 직접 입력할 수 있습니다. 생성된 내용은 저장하기 전에 교재와 대조해 주세요."],
        ["퀴즈를 시작할 수 없어요.","답이 서로 다른 카드를 4장 이상 등록해 주세요. 카드가 4장이어도 답이 겹치면 선택지가 부족할 수 있습니다. 모든 카드를 학습한 뒤에도 단어 카드로 반복 연습할 수 있습니다."],
        ["언제 ‘학습 완료’로 표시되나요?","처음 정답을 맞힌 다음 날부터 복습 대상이 됩니다. 서로 다른 날에 복습하면서 두 번 연속 맞히면 학습이 완료됩니다. 같은 날 여러 번 맞혀도 복습 일수는 늘어나지 않습니다."],
        ["기기를 바꾸기 전에 무엇을 해야 하나요?","각 단어장의 오른쪽 위 메뉴에서 ‘백업’ → ‘백업 내보내기’를 선택하고 새 기기에서도 열 수 있는 곳에 파일을 저장하세요. 새 기기에서 유형과 언어가 같은 단어장을 열고 ‘백업에서 복원’을 선택하세요.","<strong>복원하면 선택한 단어장의 내용과 학습 진행 상황이 바뀝니다.</strong> 보관할 데이터는 복원 전에 내보내 주세요."]
      ],
      help:"사용 방법에 관한 질문이나 오류 신고는 아래 이메일로 보내 주세요. 기기 모델, 운영체제 및 앱 버전과 문제가 발생했을 때 어떤 작업을 했는지 알려 주세요.",
      ads:"부적절한 광고를 신고할 때는 광고가 표시된 화면과 대략적인 날짜 및 시간을 알려 주세요. 개인정보, 교재 내용, 백업 파일은 보내지 않으셔도 됩니다.",
      operator:"단어 책장 운영자 Koronya"
    },
    privacy:{
      description:"단어 책장에서 학습 데이터, 사진, 광고 및 문의 정보를 처리하는 방법입니다.",
      date:"제정일 2026년 12월 24일", contents:"목차",
      intro:"Koronya(이하 ‘운영자’)는 ‘단어 책장’ 앱과 이 웹사이트에서 다음과 같이 정보를 처리합니다.",
      sections:{
        study:["단어장과 학습 기록",
          "앱은 카드 표시, 문제 출제, 복습 시기 결정 및 학습 알림을 위해 단어장 이름, 카드 내용, 학습 진행 상황, 학습 기록 및 각종 설정을 기기에 저장합니다. 계정을 만들 필요는 없습니다. 단어장을 운영자 서버에 자동으로 전송하는 기능은 없습니다.",
          "카드와 단어장은 앱에서 삭제할 수 있습니다. 기기에 남아 있는 앱 데이터와 설정은 기기에서 앱을 삭제하면 지울 수 있습니다. ‘앱 정리하기’만 실행하면 데이터가 남을 수 있습니다."],
        photos:["사진, 카메라 및 AI 기능",
          "앱은 문자 인식, 단어와 표현 정리, 번역 및 설명 생성을 위해 Apple의 Vision, Apple Intelligence(Foundation Models) 및 Translation 기능을 사용합니다.",
          "이러한 처리는 사용자의 기기에서 이루어집니다. 앱은 이 처리를 위해 사용자가 입력한 단어, 문장, 교재, 사진 또는 생성된 내용을 운영자 서버나 외부 AI 서비스로 전송하지 않습니다.",
          "운영자는 사용자가 입력한 정보와 생성된 내용을 AI 모델 학습, 재학습, 성능 개선 또는 광고 게재에 사용하지 않습니다.",
          "Apple이 제공하는 기능의 정보 처리 방식은 [Apple 개인정보 처리방침]을 참고해 주세요.",
          "카메라와 AI 기능은 선택 사항입니다. 이 기능을 사용하지 않고도 카드를 직접 입력할 수 있습니다."],
        backup:["백업과 알림",
          "사용자가 내보낸 백업은 선택한 저장 위치에서 관리됩니다. 기기 백업 설정에 따라 앱 데이터가 기기 백업에 포함될 수 있습니다. 앱을 삭제해도 외부에 저장된 파일과 원본 사진은 삭제되지 않습니다. 불필요한 데이터는 각 저장 위치에서 삭제해 주세요.",
          "알림을 허용하면 기기에 저장된 학습 진행 상황에 따라 알림을 예약합니다. 앱 설정이나 기기의 알림 설정에서 끌 수 있습니다."],
        ads:["광고 및 개인정보 관련 선택",
          "앱은 Google의 광고 서비스인 Google AdMob을 사용합니다. 앱에서 개인 맞춤 광고는 사용하지 않도록 설정되어 있습니다.",
          "Google과 광고 파트너는 광고 게재, 효과 측정, 부정 이용 방지, 작동 진단 및 개선을 위해 IP 주소, 이를 바탕으로 추정한 대략적인 위치, 기기 식별자, 광고 노출 및 상호작용 정보, 앱 사용 현황, 비정상 종료 정보 등을 수집하고 처리할 수 있습니다.",
          "실제 정보 처리 방식은 사용자의 지역, 동의 여부 및 기기 설정 등에 따라 달라집니다.",
          "앱은 Google의 동의 관리 시스템을 사용합니다. 사용자의 지역 및 관련 법령 등에 따라 광고 동의 화면이 표시될 수 있습니다.",
          "앱 설정에 ‘광고 개인정보 설정’이 표시되면 해당 메뉴에서 광고 관련 선택을 확인하거나 변경하고 동의를 철회할 수 있습니다.",
          "Google의 정보 수집, 이용 및 관리 방법은 [Google 개인정보처리방침] 및 [Google 서비스를 사용하는 사이트 또는 앱의 정보 사용 방식]을 참고해 주세요."],
        website:["웹사이트 방문","이 사이트는 브라우저의 언어 우선순위에 따라 표시됩니다. 언어를 직접 선택하면 해당 설정이 브라우저에 저장됩니다. ‘자동’을 선택하면 저장된 설정이 삭제됩니다.","이 웹사이트는 GitHub Pages를 통해 제공됩니다. GitHub는 안전한 서비스 제공을 위해 방문자의 IP 주소를 기록합니다. 자세한 내용은 [GitHub 개인정보처리방침]을 참고해 주세요."],
        inquiries:["문의 기록","운영자는 답변과 문제 조사를 위해 이메일 주소와 문의 내용을 사용합니다. 문의 처리가 끝나고 기록을 보관할 필요가 없어지면 삭제합니다. 기록 열람이나 삭제를 원하시면 아래 연락처로 문의해 주세요."],
        disclaimer:["저장 데이터 관리 및 면책 사항",
          "앱은 단어장 데이터, 학습 기록 및 백업 파일을 운영자에게 자동으로 전송하지 않습니다. 이 데이터는 사용자의 기기 또는 사용자가 지정한 위치에 저장됩니다. 앱 자체에서 별도로 암호화하지 않으며, 암호화나 접근 제한 등 보호 기능은 기기와 저장 위치의 설정에 따라 다릅니다.",
          "앱은 기밀 정보를 보관하기 위한 용도가 아닙니다. 비밀번호, 개인정보, 업무상 기밀 등을 등록하지 마세요. 기기 관리와 백업 파일의 저장 위치 및 공유 설정에도 주의해 주세요.",
          "사용자의 기기 관리 또는 백업 파일의 공유 및 저장 설정 등으로 인해 제3자가 데이터를 열람하거나 이용하여 발생한 손해에 대해서는 운영자에게 책임이 있는 사유가 없는 한 운영자가 책임을 지지 않습니다.",
          "앱의 AI 기능으로 생성한 번역, 설명 및 기타 정보에는 오류가 있을 수 있습니다. 운영자는 생성된 내용의 정확성, 완전성 및 적절성을 보장하지 않습니다. 필요에 따라 교재나 신뢰할 수 있는 정보 출처와 대조한 뒤 이용해 주세요.",
          "이 규정은 일본 소비자계약법 등 관련 법령에 따른 운영자의 책임을 제한하지 않습니다."],
        changes:["개정 및 문의","기능이나 정보 처리 방식이 변경되면 이 페이지에 변경 내용과 날짜를 게시합니다. 이 방침에 관한 질문이나 상담은 아래 연락처로 보내 주세요.","운영자 Koronya<br>연락처 "]
      }
    }
  },
  es: {
    language:"Idioma", auto:"Automático", brand:"Estante de palabras", main:"Navegación principal", nav:["Inicio","Ayuda","Privacidad"],
    contact:"Contacto", policy:"Política de privacidad",
    home:{
      title:"Crea tarjetas a partir de fotos", description:"Convierte tus fotos o apuntes en tarjetas, escucha palabras y repasa con cuestionarios de opción múltiple en el iPhone y el iPad.",
      label:"Tarjetas de estudio para iPhone y iPad", headline:"Tus *palabras*,<br>tu propio *estante*.",
      intro:"Una frase para tu próximo viaje o un término que necesitas para un examen. Crea tarjetas con tus fotos y apuntes, y repasa las de hoy cuando tengas un rato libre.",
      actions:["Cómo funciona","Preguntas frecuentes"], guide:"Cómo usar Estante de palabras", heading:"De la primera tarjeta al repaso",
      steps:[
        ["Usa una foto","Pulsa + en el estante para crear un mazo. Ábrelo y añade tarjetas desde el menú superior derecho. Elige una foto y selecciona las palabras. La IA puede sugerir el contenido del reverso."],
        ["Dale la vuelta","Intenta recordar la respuesta antes de tocar la tarjeta para comprobarla. Puedes barajar las tarjetas, intercambiar las caras y escuchar la pronunciación."],
        ["Repasa mañana","Prueba el cuestionario de cuatro opciones. Al día siguiente del primer acierto, podrás repasar la tarjeta. Si aciertas en dos repasos consecutivos en días distintos, la tarjeta pasará a la categoría «Dominados»."]
      ],
      alt:["Mazos de idiomas y de términos en el estante.","Selección de la columna de palabras en inglés en la foto de una página.","Tarjeta con boarding pass. Tócala para ver la traducción al español.","La respuesta tarjeta de embarque es correcta y la tarjeta figura como dominada."],
      requirements:"Requisitos", devices:"Requiere iOS 17 o iPadOS 17 o posterior. La traducción y las sugerencias de IA dependen del dispositivo, del sistema operativo y de los idiomas.", more:"Ver los requisitos"
    },
    example:["en","bookshelf","estante"], flip:"Dale la vuelta", reset:"Volver al anverso", front:"Anverso, bookshelf", back:"Reverso, estante",
    support:{
      description:"Ayuda sobre los mazos, los cuestionarios, el reconocimiento de texto en fotos, las traducciones y las copias de seguridad. Información de contacto.",
      intro:"Consulta las preguntas frecuentes. Si necesitas más ayuda, <a href='#contact'>escríbenos</a>.",
      faq:"Preguntas frecuentes",
      items:[
        ["¿Cómo creo un mazo?","Pulsa + en la esquina superior izquierda del estante. Escribe un nombre y elige si quieres estudiar un idioma o memorizar términos. Para un mazo de idiomas, elige el idioma que vas a estudiar y el de las traducciones. Una vez creado el mazo, ábrelo y toca las tres líneas de arriba a la derecha para añadir palabras o tarjetas."],
        ["¿Por qué no se reconoce bien el texto de la foto?","Haz la foto con el texto en horizontal y evita sombras y reflejos. Recorta la imagen para que solo incluya las palabras que quieres añadir. Comprueba el resultado antes de guardarlo."],
        ["¿Por qué no aparecen traducciones o sugerencias de IA?","La traducción automática de Apple requiere iOS 18 o iPadOS 18 o posterior y una combinación de idiomas compatible. Es posible que tengas que descargar los datos de los idiomas la primera vez.","Para obtener sugerencias de IA, activa Apple Intelligence en un dispositivo compatible con iOS 26 o iPadOS 26 o posterior y espera a que el modelo esté listo. Siempre puedes escribir las respuestas a mano. Contrasta las sugerencias con tus materiales de estudio antes de guardarlas."],
        ["¿Por qué no puedo iniciar un cuestionario?","Añade al menos cuatro tarjetas con respuestas distintas. Si alguna se repite, puede que falten opciones aunque tengas cuatro tarjetas. Si ya las dominas todas, puedes seguir practicando con ellas."],
        ["¿Cuándo se considera dominada una tarjeta?","Puedes repasarla a partir del día siguiente al primer acierto. Debes acertar en dos repasos consecutivos en días distintos. Aunque aciertes varias veces en un mismo día, solo contará como un día de repaso."],
        ["¿Qué hago antes de cambiar de dispositivo?","En el menú superior derecho de cada mazo, selecciona «Copia de seguridad» → «Exportar copia de seguridad». Guarda el archivo donde puedas abrirlo desde el nuevo dispositivo. Allí, abre un mazo del mismo tipo y con los mismos idiomas y elige «Restaurar desde una copia de seguridad».","<strong>Al restaurar la copia se sustituyen el contenido y el progreso del mazo seleccionado.</strong> Exporta antes los datos que quieras conservar."]
      ],
      help:"Si tienes dudas o quieres informar de un error, escríbenos a la dirección de abajo. Indica el modelo del dispositivo, las versiones del sistema operativo y de la app y qué estabas haciendo cuando surgió el problema.",
      ads:"Para informar de un anuncio inapropiado, indica en qué pantalla apareció y la fecha y hora aproximadas. No hace falta que envíes datos personales, materiales de estudio ni copias de seguridad.",
      operator:"Responsable de Estante de palabras — Koronya"
    },
    privacy:{
      description:"Cómo trata Estante de palabras los datos de estudio, las fotos, la publicidad y las consultas.",
      date:"Vigente desde el 24 de diciembre de 2026", contents:"Índice",
      intro:"Esta política explica cómo Koronya (en adelante, «el responsable») trata la información en la app Estante de palabras y en este sitio web.",
      sections:{
        study:["Mazos e historial de estudio",
          "La app guarda en tu dispositivo los nombres de los mazos, el contenido de las tarjetas, el progreso, el historial de estudio y los ajustes para mostrar tarjetas, preparar cuestionarios, programar repasos y enviarte recordatorios. No necesitas una cuenta. La app no envía automáticamente los mazos a los servidores del responsable.",
          "Puedes eliminar tarjetas y mazos desde la app. Para borrar los datos y ajustes locales restantes, elimina la app del dispositivo. Si solo desinstalas la app conservando los datos, estos pueden permanecer en el dispositivo."],
        photos:["Fotos, cámara y funciones de IA",
          "La app utiliza Vision, Apple Intelligence (Foundation Models) y Translation de Apple para reconocer texto, dar formato a palabras y expresiones, traducirlas y generar explicaciones.",
          "Estas operaciones se realizan en tu dispositivo. La app no envía las palabras, frases, materiales de estudio o fotos que introduces ni el contenido generado a los servidores del responsable ni a servicios externos de IA para realizar estas tareas.",
          "El responsable no utiliza los datos que introduces ni el contenido generado para entrenar, volver a entrenar o mejorar modelos de IA ni para mostrar anuncios.",
          "Para saber cómo trata Apple la información, consulta la [política de privacidad de Apple].",
          "El uso de la cámara y de las funciones de IA es opcional. También puedes crear tarjetas manualmente."],
        backup:["Copias de seguridad y notificaciones",
          "Las copias que exportas se gestionan en la ubicación que elijas. Según tus ajustes, la copia de seguridad del dispositivo puede incluir datos de la app. Eliminar la app no borra los archivos guardados en otros lugares ni las fotos originales. Elimina los datos que ya no necesites de cada ubicación.",
          "Si permites las notificaciones, la app programa recordatorios según tu progreso en el dispositivo. Puedes desactivarlos en los ajustes de la app o en los de notificaciones del dispositivo."],
        ads:["Publicidad y opciones de privacidad",
          "La app utiliza el servicio de publicidad Google AdMob. Los anuncios personalizados están desactivados en la app.",
          "Google y sus socios publicitarios pueden recopilar y tratar la dirección IP, la ubicación aproximada derivada de ella, identificadores del dispositivo, datos de visualización e interacción con anuncios, uso de la app, informes de fallos y otros datos similares para mostrar anuncios, medir su eficacia, prevenir el fraude, diagnosticar problemas y mejorar el servicio.",
          "El tratamiento de los datos varía según tu región, el consentimiento que hayas dado y los ajustes del dispositivo, entre otros factores.",
          "La app utiliza el sistema de gestión del consentimiento de Google. Según tu región y la legislación aplicable, es posible que aparezca una pantalla de consentimiento para la publicidad.",
          "Si ves «Privacidad de anuncios» en los ajustes de la app, puedes consultar o modificar allí tus preferencias y retirar tu consentimiento.",
          "Para saber cómo recopila, utiliza y gestiona Google la información, consulta la [política de privacidad de Google] y [cómo utiliza Google la información de sitios y aplicaciones que usan sus servicios]."],
        website:["Visitas a este sitio web","Este sitio utiliza los idiomas preferidos del navegador. Si eliges un idioma manualmente, la selección se guarda en este navegador. Selecciona «Automático» para borrarla.","Este sitio se aloja en GitHub Pages. GitHub registra la dirección IP de los visitantes para garantizar la seguridad del servicio. Consulta la [declaración de privacidad de GitHub] para obtener más información."],
        inquiries:["Registro de consultas","El responsable utiliza tu dirección de correo electrónico y el contenido de tu consulta para responderte e investigar problemas. Los registros se eliminan cuando se resuelve la consulta y dejan de ser necesarios. Para solicitar acceso a ellos o su eliminación, utiliza los datos de contacto que figuran al final."],
        disclaimer:["Gestión de datos y responsabilidad",
          "La app no envía automáticamente al responsable los mazos, el historial de estudio ni las copias de seguridad. Estos datos se guardan en tu dispositivo o donde tú elijas. La app no aplica un cifrado propio. La protección, incluido el cifrado y los controles de acceso, depende de los ajustes del dispositivo y del lugar de almacenamiento.",
          "La app no está diseñada para almacenar información confidencial. No registres contraseñas, datos personales ni información profesional confidencial. Presta atención a la gestión del dispositivo y a dónde guardas y con quién compartes las copias de seguridad.",
          "El responsable no responde de los daños derivados del acceso o uso de datos por terceros debido a la forma en que gestionas tu dispositivo, guardas las copias de seguridad o las compartes, salvo por causas imputables al responsable.",
          "Las traducciones, explicaciones y demás información generada por la IA de la app pueden contener errores. No se garantiza su exactitud, integridad ni idoneidad. Cuando sea necesario, contrasta el contenido con materiales de estudio o fuentes fiables antes de utilizarlo.",
          "Estas disposiciones no limitan la responsabilidad que impongan al responsable la Ley de Contratos de Consumo de Japón u otras leyes aplicables."],
        changes:["Cambios y contacto","Cuando cambien las funciones o el tratamiento de la información, publicaremos aquí los cambios y su fecha. Si tienes preguntas sobre esta política, utiliza los siguientes datos de contacto.","Responsable — Koronya<br>Contacto — "]
      }
    }
  }
};
