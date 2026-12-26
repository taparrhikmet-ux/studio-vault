(() => {
  'use strict';

  const DB_NAME = 'StudioVaultDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'gear';
  const FALLBACK_KEY = 'studiovault_gear_v1';
  const THEME_KEY = 'studiovault_theme_v1';
  const LANG_KEY = 'studiovault_lang_v1';
  const AUTH_KEY = 'studiovault_auth_v1';
  const AUTH_USER = 'admin';
  const AUTH_PASS_HASH = '28a3cb8465128cdfb8225be27fabcae9dda4ced3cb2a87ef2728c7df64ad7ead';

  const SUPABASE_URL = 'https://pwgptfpicqsvzyqmcqon.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_Jp5Ss83sRa0rvv9ykhQUyw_33TOXPt1';
  const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

  const CATEGORIES = [
    'Cameras',
    'Lighting',
    'Lenses',
    'Audio',
    'Grip & Stands',
    'Monitors & Wireless',
    'Power & Batteries',
    'Accessories',
  ];

  const I18N = {
    en: {
      library: 'Library',
      navAllGear: 'All Gear',
      navActiveRentals: 'Active Rentals',
      navHistory: 'Rental History',
      categories: 'Categories',
      allCategories: 'All Categories',
      exportBtn: 'Export',
      importBtn: 'Import',
      searchPlaceholder: 'Search gear or renter...',
      addGearBtn: 'Add Gear',
      statTotal: 'Total',
      statAvailable: 'Available',
      statRented: 'Rented Out',
      statAttention: 'Attention',
      overdueLabel: 'overdue',
      filterAll: 'All',
      statusAvailable: 'Available',
      statusRented: 'Rented Out',
      statusOverdue: 'Overdue',
      statusMaintenance: 'Maintenance',
      sortUpdated: 'Recently Updated',
      sortName: 'Name (A–Z)',
      sortRate: 'Daily Rate (High–Low)',
      sortStatus: 'Status',
      loadSamples: 'Load Samples',
      inspectorTitle: 'Details',
      addGearTitle: 'Add Studio Gear',
      editGearTitle: 'Edit Studio Gear',
      dropPhoto: 'Drop photo',
      productPhoto: 'Product Photo',
      chooseFile: 'Choose File…',
      removeBtn: 'Remove',
      imageUrlPlaceholder: 'Or paste image URL (https://...)',
      photoHint: 'Drag & drop a photo here or on any card. Saved locally.',
      productNameLabel: 'Product Name *',
      productNamePlaceholder: 'e.g. ARRI SkyPanel S60-C, Sony FX6...',
      categoryLabel: 'Category *',
      availabilityLabel: 'Availability',
      brandLabel: 'Brand / Model',
      brandPlaceholder: 'e.g. Sony, Aputure',
      serialLabel: 'Serial / Asset Tag',
      serialPlaceholder: 'e.g. CAM-004',
      dailyRateLabel: 'Daily Rate ($)',
      valueLabel: 'Replacement Value ($)',
      conditionLabel: 'Condition',
      condExcellent: 'Excellent',
      condGood: 'Good',
      condFair: 'Fair',
      condRepair: 'Needs Repair',
      locationLabel: 'Storage Location',
      locationPlaceholder: 'e.g. Vault A · Shelf 2',
      notesLabel: 'Included Accessories & Notes',
      notesPlaceholder: 'Batteries, softbox, hard case...',
      deleteBtn: 'Delete',
      cancelBtn: 'Cancel',
      saveGearBtn: 'Save Gear',
      rentModalTitle: 'Check Out Gear',
      renterNameLabel: 'Rented To (Name / Production) *',
      renterNamePlaceholder: 'e.g. Alex Rivera / Neon Films',
      renterContactLabel: 'Phone or Email',
      renterContactPlaceholder: '555-0192 or alex@neonfilms.com',
      rentDateLabel: 'Rented Date *',
      dueDateLabel: 'Expected Return',
      paymentStatusLabel: 'Payment Status',
      payUnpaid: 'Unpaid / Invoice',
      payDeposit: 'Deposit Paid',
      payFull: 'Paid in Full',
      rentNotesLabel: 'Rental Notes',
      rentNotesPlaceholder: 'Included cables, stands, sandbags...',
      confirmCheckoutBtn: 'Confirm Check-Out',
      cmdPlaceholder: 'Type a command or search gear...',
      shortcutsTitle: 'Keyboard Shortcuts',
      scAdd: 'Add New Gear',
      scSearch: 'Search Gear & Renters',
      scCmd: 'Command Palette',
      scView: 'Toggle Grid / List View',
      scHelp: 'Keyboard Shortcuts',
      scEsc: 'Close Panel or Modal',
      itemsSingular: 'item',
      itemsPlural: 'items',
      checkedOutCount: 'checked out',
      allCheckouts: 'All check-outs',
      emptyTitle: 'No studio gear yet',
      emptyNoMatch: 'No matching gear',
      emptyDesc: 'Add your cameras, lights, and audio gear—or load sample items to explore.',
      emptyNoMatchDesc: 'Try clearing your search or changing the status filter.',
      noActiveRentals: 'No active rentals',
      noActiveRentalsDesc: 'All studio equipment is checked in. Tap "Rent Out" on any available item to log a rental.',
      noHistory: 'No rental history yet',
      noHistoryDesc: 'Completed and active rentals will appear here automatically.',
      noPhoto: 'No Photo',
      rentOutBtn: 'Rent Out',
      returnBtn: 'Return',
      markReturnedBtn: 'Mark Returned',
      setAvailableBtn: 'Set Available',
      editBtn: 'Edit',
      duePrefix: 'Due',
      outPrefix: 'Out',
      backPrefix: 'Back',
      rentedToPrefix: 'Rented to',
      inStudio: 'In studio',
      noContact: 'No contact',
      noRate: 'No rate',
      perDayShort: '/d',
      perDayFull: '/day',
      thProduct: 'Product',
      thCategory: 'Category',
      thStatus: 'Status',
      thRate: 'Rate',
      thRentedLocation: 'Rented To / Location',
      thActions: 'Actions',
      thGear: 'Gear',
      thRentedTo: 'Rented To',
      thRentedDate: 'Rented Date',
      thDueDate: 'Due Date',
      thRatePayment: 'Rate & Payment',
      thRenter: 'Renter',
      thReturnedStatus: 'Returned / Status',
      thNotes: 'Notes',
      specBrand: 'Brand',
      specSerial: 'Serial / Tag',
      specRate: 'Daily Rate',
      specValue: 'Value',
      specCondition: 'Condition',
      specLocation: 'Location',
      specNotes: 'Included & Notes',
      pastHistoryHeading: 'Rental History',
      noPastRentals: 'No past rentals recorded.',
      catMap: {
        'Cameras': 'Cameras',
        'Lighting': 'Lighting',
        'Lenses': 'Lenses',
        'Audio': 'Audio',
        'Grip & Stands': 'Grip & Stands',
        'Monitors & Wireless': 'Monitors & Wireless',
        'Power & Batteries': 'Power & Batteries',
        'Accessories': 'Accessories',
      },
      toastSaved: 'Saved changes',
      toastAdded: 'Added to studio',
      toastDeleted: 'Item deleted',
      toastCheckedOut: 'Checked out to',
      toastReturned: 'returned',
      toastAvailable: 'marked available',
      toastPhotoUpdated: 'Updated photo for',
      toastCopied: 'Copied gear summary',
      toastSamples: 'Loaded sample studio gear',
      toastExported: 'Backup exported',
      toastImported: 'Imported items',
      toastInvalidFile: 'Invalid JSON backup',
      confirmDelete: 'Delete this gear item?',
      confirmSamples: 'Append sample studio gear items?',
      cmdAdd: 'Add New Studio Gear',
      cmdTheme: 'Toggle Light / Dark Mode',
      cmdShortcuts: 'Keyboard Shortcuts',
      cmdNoResults: 'No matching commands or gear',
      authSubtitle: 'Sign in to manage studio equipment & rentals',
      authUserLabel: 'Username',
      authPassLabel: 'Password',
      authPassPlaceholder: 'Enter password...',
      authSignInBtn: 'Unlock StudioVault',
      authInvalid: 'Incorrect username or password',
      confirmClearAll: 'Delete ALL gear items from the database? This cannot be undone.',
      toastCleared: 'All gear deleted',
      toastSyncError: 'Database sync error — saved locally',
    },
    fr: {
      library: 'Bibliothèque',
      navAllGear: 'Tout le matériel',
      navActiveRentals: 'Locations actives',
      navHistory: 'Historique',
      categories: 'Catégories',
      allCategories: 'Toutes les catégories',
      exportBtn: 'Exporter',
      importBtn: 'Importer',
      searchPlaceholder: 'Rechercher matériel ou client...',
      addGearBtn: 'Ajouter',
      statTotal: 'Total',
      statAvailable: 'Disponible',
      statRented: 'Loué',
      statAttention: 'Attention',
      overdueLabel: 'en retard',
      filterAll: 'Tous',
      statusAvailable: 'Disponible',
      statusRented: 'Loué',
      statusOverdue: 'En retard',
      statusMaintenance: 'Maintenance',
      sortUpdated: 'Récemment modifié',
      sortName: 'Nom (A–Z)',
      sortRate: 'Tarif/jour (Décroissant)',
      sortStatus: 'Statut',
      loadSamples: 'Charger exemples',
      inspectorTitle: 'Détails',
      addGearTitle: 'Ajouter du matériel',
      editGearTitle: 'Modifier le matériel',
      dropPhoto: 'Déposer photo',
      productPhoto: 'Photo du produit',
      chooseFile: 'Choisir un fichier…',
      removeBtn: 'Supprimer',
      imageUrlPlaceholder: 'Ou coller une URL d’image (https://...)',
      photoHint: 'Glissez-déposez une photo ici ou sur une carte. Sauvegardé localement.',
      productNameLabel: 'Nom du produit *',
      productNamePlaceholder: 'ex. ARRI SkyPanel S60-C, Sony FX6...',
      categoryLabel: 'Catégorie *',
      availabilityLabel: 'Disponibilité',
      brandLabel: 'Marque / Modèle',
      brandPlaceholder: 'ex. Sony, Aputure',
      serialLabel: 'N° de série / Tag',
      serialPlaceholder: 'ex. CAM-004',
      dailyRateLabel: 'Tarif journalier ($)',
      valueLabel: 'Valeur de remplacement ($)',
      conditionLabel: 'État',
      condExcellent: 'Excellent',
      condGood: 'Bon',
      condFair: 'Correct',
      condRepair: 'À réparer',
      locationLabel: 'Emplacement',
      locationPlaceholder: 'ex. Étagère A · Bac 2',
      notesLabel: 'Accessoires inclus & Notes',
      notesPlaceholder: 'Batteries, softbox, valise...',
      deleteBtn: 'Supprimer',
      cancelBtn: 'Annuler',
      saveGearBtn: 'Enregistrer',
      rentModalTitle: 'Louer le matériel',
      renterNameLabel: 'Loué à (Nom / Production) *',
      renterNamePlaceholder: 'ex. Alex Rivera / Neon Films',
      renterContactLabel: 'Téléphone ou Email',
      renterContactPlaceholder: '06 12 34 56 78 ou alex@studio.fr',
      rentDateLabel: 'Date de location *',
      dueDateLabel: 'Retour prévu',
      paymentStatusLabel: 'Statut du paiement',
      payUnpaid: 'Non payé / Facture',
      payDeposit: 'Acompte versé',
      payFull: 'Payé intégralement',
      rentNotesLabel: 'Notes de location',
      rentNotesPlaceholder: 'Câbles inclus, trépieds...',
      confirmCheckoutBtn: 'Confirmer la location',
      cmdPlaceholder: 'Taper une commande ou chercher...',
      shortcutsTitle: 'Raccourcis clavier',
      scAdd: 'Ajouter du matériel',
      scSearch: 'Rechercher matériel et clients',
      scCmd: 'Palette de commandes',
      scView: 'Vue Grille / Liste',
      scHelp: 'Raccourcis clavier',
      scEsc: 'Fermer le panneau ou la fenêtre',
      itemsSingular: 'article',
      itemsPlural: 'articles',
      checkedOutCount: 'en location',
      allCheckouts: 'Toutes les locations',
      emptyTitle: 'Aucun matériel pour le moment',
      emptyNoMatch: 'Aucun résultat',
      emptyDesc: 'Ajoutez vos caméras, lumières et micros — ou chargez des exemples.',
      emptyNoMatchDesc: 'Essayez d’effacer votre recherche ou de changer le filtre.',
      noActiveRentals: 'Aucune location en cours',
      noActiveRentalsDesc: 'Tout le matériel est au studio. Appuyez sur « Louer » sur un article disponible.',
      noHistory: 'Aucun historique',
      noHistoryDesc: 'Les locations passées et actives apparaîtront ici automatiquement.',
      noPhoto: 'Pas de photo',
      rentOutBtn: 'Louer',
      returnBtn: 'Rendre',
      markReturnedBtn: 'Marquer rendu',
      setAvailableBtn: 'Disponible',
      editBtn: 'Modifier',
      duePrefix: 'Prévu le',
      outPrefix: 'Sorti',
      backPrefix: 'Rendu',
      rentedToPrefix: 'Loué à',
      inStudio: 'Au studio',
      noContact: 'Aucun contact',
      noRate: 'Sans tarif',
      perDayShort: '/j',
      perDayFull: '/jour',
      thProduct: 'Produit',
      thCategory: 'Catégorie',
      thStatus: 'Statut',
      thRate: 'Tarif',
      thRentedLocation: 'Loué à / Emplacement',
      thActions: 'Actions',
      thGear: 'Matériel',
      thRentedTo: 'Loué à',
      thRentedDate: 'Date de sortie',
      thDueDate: 'Date de retour',
      thRatePayment: 'Tarif & Paiement',
      thRenter: 'Client',
      thReturnedStatus: 'Rendu / Statut',
      thNotes: 'Notes',
      specBrand: 'Marque',
      specSerial: 'N° de série',
      specRate: 'Tarif/jour',
      specValue: 'Valeur',
      specCondition: 'État',
      specLocation: 'Emplacement',
      specNotes: 'Accessoires & Notes',
      pastHistoryHeading: 'Historique des locations',
      noPastRentals: 'Aucune location passée.',
      catMap: {
        'Cameras': 'Caméras',
        'Lighting': 'Éclairage',
        'Lenses': 'Objectifs',
        'Audio': 'Audio',
        'Grip & Stands': 'Machinerie & Pieds',
        'Monitors & Wireless': 'Moniteurs & HF',
        'Power & Batteries': 'Batteries & Alim',
        'Accessories': 'Accessoires',
      },
      toastSaved: 'Modifications enregistrées',
      toastAdded: 'Ajouté au studio',
      toastDeleted: 'Article supprimé',
      toastCheckedOut: 'Loué à',
      toastReturned: 'rendu',
      toastAvailable: 'marqué disponible',
      toastPhotoUpdated: 'Photo mise à jour pour',
      toastCopied: 'Résumé copié',
      toastSamples: 'Exemples chargés',
      toastExported: 'Sauvegarde exportée',
      toastImported: 'Articles importés',
      toastInvalidFile: 'Fichier JSON invalide',
      confirmDelete: 'Supprimer cet article ?',
      confirmSamples: 'Ajouter les articles d’exemple ?',
      cmdAdd: 'Ajouter du matériel',
      cmdTheme: 'Changer le thème Clair / Sombre',
      cmdShortcuts: 'Raccourcis clavier',
      cmdNoResults: 'Aucune commande ou matériel trouvé',
      authSubtitle: 'Connectez-vous pour gérer le matériel et les locations',
      authUserLabel: 'Nom d’utilisateur',
      authPassLabel: 'Mot de passe',
      authPassPlaceholder: 'Entrer le mot de passe...',
      authSignInBtn: 'Déverrouiller StudioVault',
      authInvalid: 'Nom d’utilisateur ou mot de passe incorrect',
      confirmClearAll: 'Supprimer TOUT le matériel de la base de données ? Action irréversible.',
      toastCleared: 'Tout le matériel a été supprimé',
      toastSyncError: 'Erreur de synchronisation — sauvegardé localement',
    },
    ar: {
      library: 'المكتبة',
      navAllGear: 'كل المعدات',
      navActiveRentals: 'الإيجارات النشطة',
      navHistory: 'سجل الإيجارات',
      categories: 'الفئات',
      allCategories: 'كل الفئات',
      exportBtn: 'تصدير',
      importBtn: 'استيراد',
      searchPlaceholder: 'ابحث عن معدة أو مستأجر...',
      addGearBtn: 'إضافة معدة',
      statTotal: 'الإجمالي',
      statAvailable: 'متاح',
      statRented: 'مؤجر',
      statAttention: 'تنبيه',
      overdueLabel: 'متأخر',
      filterAll: 'الكل',
      statusAvailable: 'متاح',
      statusRented: 'مؤجر',
      statusOverdue: 'متأخر',
      statusMaintenance: 'صيانة',
      sortUpdated: 'الأحدث تعديلاً',
      sortName: 'الاسم (أ–ي)',
      sortRate: 'السعر اليومي (الأعلى)',
      sortStatus: 'الحالة',
      loadSamples: 'تحميل أمثلة',
      inspectorTitle: 'التفاصيل',
      addGearTitle: 'إضافة معدة للاستوديو',
      editGearTitle: 'تعديل المعدة',
      dropPhoto: 'أفلت صورة',
      productPhoto: 'صورة المنتج',
      chooseFile: 'اختر ملفاً…',
      removeBtn: 'إزالة',
      imageUrlPlaceholder: 'أو الصق رابط الصورة (https://...)',
      photoHint: 'اسحب وأفلت صورة هنا أو على أي بطاقة. تُحفظ محلياً.',
      productNameLabel: 'اسم المنتج *',
      productNamePlaceholder: 'مثال: ARRI SkyPanel S60-C, Sony FX6...',
      categoryLabel: 'الفئة *',
      availabilityLabel: 'التوفر',
      brandLabel: 'العلامة / الموديل',
      brandPlaceholder: 'مثال: Sony, Aputure',
      serialLabel: 'الرقم التسلسلي',
      serialPlaceholder: 'مثال: CAM-004',
      dailyRateLabel: 'السعر اليومي ($)',
      valueLabel: 'قيمة الاستبدال ($)',
      conditionLabel: 'الحالة الفنية',
      condExcellent: 'ممتازة',
      condGood: 'جيدة',
      condFair: 'مقبولة',
      condRepair: 'تحتاج صيانة',
      locationLabel: 'مكان التخزين',
      locationPlaceholder: 'مثال: الرف A · الصندوق 2',
      notesLabel: 'الملحقات والملاحظات',
      notesPlaceholder: 'بطاريات، سوفت بوكس، حقيبة...',
      deleteBtn: 'حذف',
      cancelBtn: 'إلغاء',
      saveGearBtn: 'حفظ المعدة',
      rentModalTitle: 'تأجير المعدة',
      renterNameLabel: 'مؤجر إلى (الاسم / الجهة) *',
      renterNamePlaceholder: 'مثال: أحمد علي / شركة إنتاج',
      renterContactLabel: 'الهاتف أو البريد الإلكتروني',
      renterContactPlaceholder: '0612345678 أو email@studio.com',
      rentDateLabel: 'تاريخ التأجير *',
      dueDateLabel: 'تاريخ الإرجاع المتوقع',
      paymentStatusLabel: 'حالة الدفع',
      payUnpaid: 'غير مدفوع / فاتورة',
      payDeposit: 'تم دفع عربون',
      payFull: 'مدفوع بالكامل',
      rentNotesLabel: 'ملاحظات التأجير',
      rentNotesPlaceholder: 'كابلات، حوامل، ملحقات...',
      confirmCheckoutBtn: 'تأكيد التأجير',
      cmdPlaceholder: 'اكتب أمراً أو ابحث عن معدة...',
      shortcutsTitle: 'اختصارات لوحة المفاتيح',
      scAdd: 'إضافة معدة جديدة',
      scSearch: 'البحث في المعدات والمستأجرين',
      scCmd: 'لوحة الأوامر',
      scView: 'تبديل العرض (شبكة / قائمة)',
      scHelp: 'اختصارات لوحة المفاتيح',
      scEsc: 'إغلاق النافذة أو اللوحة',
      itemsSingular: 'عنصر',
      itemsPlural: 'عناصر',
      checkedOutCount: 'مؤجرة حالياً',
      allCheckouts: 'كل عمليات التأجير',
      emptyTitle: 'لا توجد معدات بعد',
      emptyNoMatch: 'لا توجد نتائج مطابقة',
      emptyDesc: 'أضف الكاميرات والإضاءة والصوتيات — أو حمّل أمثلة جاهزة.',
      emptyNoMatchDesc: 'جرّب مسح البحث أو تغيير فلتر الحالة.',
      noActiveRentals: 'لا توجد إيجارات نشطة',
      noActiveRentalsDesc: 'كل المعدات موجودة في الاستوديو. اضغط "تأجير" على أي معدة متاحة.',
      noHistory: 'لا يوجد سجل إيجارات بعد',
      noHistoryDesc: 'ستظهر هنا الإيجارات النشطة والمكتملة تلقائياً.',
      noPhoto: 'بدون صورة',
      rentOutBtn: 'تأجير',
      returnBtn: 'إرجاع',
      markReturnedBtn: 'تأكيد الإرجاع',
      setAvailableBtn: 'جعله متاحاً',
      editBtn: 'تعديل',
      duePrefix: 'الإرجاع',
      outPrefix: 'خروج',
      backPrefix: 'رجوع',
      rentedToPrefix: 'مؤجر إلى',
      inStudio: 'في الاستوديو',
      noContact: 'بدون جهة اتصال',
      noRate: 'بدون سعر',
      perDayShort: '/يوم',
      perDayFull: '/يومياً',
      thProduct: 'المنتج',
      thCategory: 'الفئة',
      thStatus: 'الحالة',
      thRate: 'السعر',
      thRentedLocation: 'المستأجر / الموقع',
      thActions: 'إجراءات',
      thGear: 'المعدة',
      thRentedTo: 'مؤجر إلى',
      thRentedDate: 'تاريخ التأجير',
      thDueDate: 'تاريخ الإرجاع',
      thRatePayment: 'السعر والدفع',
      thRenter: 'المستأجر',
      thReturnedStatus: 'الإرجاع / الحالة',
      thNotes: 'ملاحظات',
      specBrand: 'العلامة',
      specSerial: 'الرقم التسلسلي',
      specRate: 'السعر اليومي',
      specValue: 'القيمة',
      specCondition: 'الحالة الفنية',
      specLocation: 'الموقع',
      specNotes: 'الملحقات والملاحظات',
      pastHistoryHeading: 'سجل الإيجارات السابقة',
      noPastRentals: 'لا توجد إيجارات سابقة مسجلة.',
      catMap: {
        'Cameras': 'كاميرات',
        'Lighting': 'إضاءة',
        'Lenses': 'عدسات',
        'Audio': 'صوتيات',
        'Grip & Stands': 'حوامل ومعدات تثبيت',
        'Monitors & Wireless': 'شاشات ونقل لاسلكي',
        'Power & Batteries': 'بطاريات وطاقة',
        'Accessories': 'إكسسوارات',
      },
      toastSaved: 'تم حفظ التعديلات',
      toastAdded: 'تمت الإضافة للاستوديو',
      toastDeleted: 'تم حذف العنصر',
      toastCheckedOut: 'تم التأجير إلى',
      toastReturned: 'تم إرجاعه',
      toastAvailable: 'أصبح متاحاً',
      toastPhotoUpdated: 'تم تحديث الصورة لـ',
      toastCopied: 'تم نسخ ملخص المعدة',
      toastSamples: 'تم تحميل أمثلة المعدات',
      toastExported: 'تم تصدير النسخة الاحتياطية',
      toastImported: 'تم استيراد العناصر',
      toastInvalidFile: 'ملف JSON غير صالح',
      confirmDelete: 'هل تريد حذف هذه المعدة؟',
      confirmSamples: 'إضافة معدات الاستوديو التجريبية؟',
      cmdAdd: 'إضافة معدة جديدة',
      cmdTheme: 'تبديل الوضع الفاتح / الداكن',
      cmdShortcuts: 'اختصارات لوحة المفاتيح',
      cmdNoResults: 'لا توجد أوامر أو معدات مطابقة',
      authSubtitle: 'سجّل الدخول لإدارة معدات الاستوديو والإيجارات',
      authUserLabel: 'اسم المستخدم',
      authPassLabel: 'كلمة المرور',
      authPassPlaceholder: 'أدخل كلمة المرور...',
      authSignInBtn: 'فتح StudioVault',
      authInvalid: 'اسم المستخدم أو كلمة المرور غير صحيحة',
      confirmClearAll: 'هل تريد حذف جميع المعدات من قاعدة البيانات؟ لا يمكن التراجع عن ذلك.',
      toastCleared: 'تم حذف جميع المعدات',
      toastSyncError: 'خطأ في مزامنة قاعدة البيانات — تم الحفظ محلياً',
    },
  };

  // State
  let gearList = [];
  let currentLang = localStorage.getItem(LANG_KEY) || 'en';
  if (!I18N[currentLang]) currentLang = 'en';
  let currentView = 'inventory';
  let currentCategory = 'all';
  let currentStatusFilter = 'all';
  let currentLayout = 'grid';
  let selectedGearId = null;
  let pendingImageData = '';
  let cmdActiveIndex = 0;

  const $ = (id) => document.getElementById(id);
  const contentArea = $('contentArea');
  const searchInput = $('searchInput');
  const sortSelect = $('sortSelect');
  const toolbar = $('toolbar');
  const summaryStrip = $('summaryStrip');
  const inspectorPanel = $('inspectorPanel');
  const sidebar = $('sidebar');
  const sidebarBackdrop = $('sidebarBackdrop');

  function t(key) {
    return I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
  }

  function tCat(cat) {
    return I18N[currentLang]?.catMap?.[cat] ?? cat;
  }

  function tCond(cond) {
    const map = {
      'Excellent': t('condExcellent'),
      'Good': t('condGood'),
      'Fair': t('condFair'),
      'Needs Repair': t('condRepair'),
    };
    return map[cond] || cond;
  }

  function tPay(pay) {
    const map = {
      'Unpaid': t('payUnpaid'),
      'Deposit Paid': t('payDeposit'),
      'Paid in Full': t('payFull'),
    };
    return map[pay] || pay;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    // Populate Category select in Add/Edit modal
    const catSelect = $('gearCategory');
    const prevCat = catSelect.value;
    catSelect.innerHTML = CATEGORIES.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(tCat(c))}</option>`).join('');
    if (prevCat) catSelect.value = prevCat;

    render();
  }

  // Mobile Drawer Controls
  function isMobile() {
    return window.innerWidth <= 900;
  }

  function openMobileSidebar() {
    sidebar.classList.add('mobile-open');
    sidebarBackdrop.hidden = false;
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('mobile-open');
    sidebarBackdrop.hidden = true;
  }

  // Theme
  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(THEME_KEY, theme);
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.removeItem(THEME_KEY);
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const next = (current === 'dark' || (!current && prefersDark)) ? 'light' : 'dark';
    applyTheme(next);
  }

  // IndexedDB
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function rowToGear(row) {
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      brand: row.brand || '',
      serial: row.serial || '',
      dailyRate: Number(row.daily_rate) || 0,
      replacementValue: Number(row.replacement_value) || 0,
      condition: row.condition || 'Excellent',
      location: row.location || '',
      status: row.status || 'available',
      image: row.image || '',
      notes: row.notes || '',
      currentRental: row.current_rental || null,
      rentalHistory: Array.isArray(row.rental_history) ? row.rental_history : [],
      updatedAt: Number(row.updated_at) || Date.now(),
    };
  }

  function gearToRow(item) {
    return {
      id: item.id,
      name: item.name,
      category: item.category,
      brand: item.brand || '',
      serial: item.serial || '',
      daily_rate: Number(item.dailyRate) || 0,
      replacement_value: Number(item.replacementValue) || 0,
      condition: item.condition || 'Excellent',
      location: item.location || '',
      status: item.status || 'available',
      image: item.image || '',
      notes: item.notes || '',
      current_rental: item.currentRental || null,
      rental_history: Array.isArray(item.rentalHistory) ? item.rentalHistory : [],
      updated_at: Number(item.updatedAt) || Date.now(),
    };
  }

  async function loadLocalCache() {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      try {
        const raw = localStorage.getItem(FALLBACK_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    }
  }

  async function saveLocalCache(items) {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.clear();
        items.forEach((item) => store.put(item));
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      localStorage.setItem(FALLBACK_KEY, JSON.stringify(items));
    }
  }

  async function loadGearFromDB() {
    if (supabaseClient) {
      try {
        const { data, error } = await supabaseClient
          .from('studio_gear')
          .select('*')
          .order('updated_at', { ascending: false });
        if (!error && Array.isArray(data)) {
          const mapped = data.map(rowToGear);
          await saveLocalCache(mapped);
          return mapped;
        }
        if (error) showToast(t('toastSyncError'));
      } catch {
        showToast(t('toastSyncError'));
      }
    }
    return loadLocalCache();
  }

  async function saveAllGearToDB(items) {
    await saveLocalCache(items);
    if (supabaseClient && items.length > 0) {
      try {
        const rows = items.map(gearToRow);
        const { error } = await supabaseClient.from('studio_gear').upsert(rows, { onConflict: 'id' });
        if (error) showToast(t('toastSyncError'));
      } catch {
        showToast(t('toastSyncError'));
      }
    }
  }

  async function upsertGearToDB(item) {
    await saveLocalCache(gearList);
    if (supabaseClient) {
      try {
        const { error } = await supabaseClient.from('studio_gear').upsert(gearToRow(item), { onConflict: 'id' });
        if (error) showToast(t('toastSyncError'));
      } catch {
        showToast(t('toastSyncError'));
      }
    }
  }

  async function deleteGearFromDB(id) {
    await saveLocalCache(gearList);
    if (supabaseClient) {
      try {
        const { error } = await supabaseClient.from('studio_gear').delete().eq('id', id);
        if (error) showToast(t('toastSyncError'));
      } catch {
        showToast(t('toastSyncError'));
      }
    }
  }

  async function clearAllGearFromDB() {
    gearList = [];
    await saveLocalCache([]);
    if (supabaseClient) {
      try {
        const { error } = await supabaseClient.from('studio_gear').delete().neq('id', '');
        if (error) showToast(t('toastSyncError'));
      } catch {
        showToast(t('toastSyncError'));
      }
    }
  }

  // Pure-JS SHA-256 so auth works on both HTTPS and plain HTTP LAN
  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const l = bytes.length;
    const total = Math.ceil((l + 9) / 64) * 64;
    const padded = new Uint8Array(total);
    padded.set(bytes);
    padded[l] = 0x80;
    const bitLen = l * 8;
    const dv = new DataView(padded.buffer);
    dv.setUint32(total - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(total - 4, bitLen >>> 0, false);

    const rotr = (n, x) => (x >>> n) | (x << (32 - n));
    const W = new Uint32Array(64);
    for (let i = 0; i < total; i += 64) {
      for (let t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4, false);
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
        const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
        const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0,
      ];
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  async function uploadPhotoIfPossible(dataUrl, gearId) {
    if (!supabaseClient || !dataUrl || !dataUrl.startsWith('data:image/')) return dataUrl;
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const path = `${gearId || uid()}_${Date.now()}.jpg`;
      const { error } = await supabaseClient.storage
        .from('gear-photos')
        .upload(path, blob, { contentType: 'image/jpeg', upsert: true });
      if (error) return dataUrl;
      const { data } = supabaseClient.storage.from('gear-photos').getPublicUrl(path);
      return data?.publicUrl || dataUrl;
    } catch {
      return dataUrl;
    }
  }

  // Helpers
  function uid() {
    return 'gear_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function todayISO() {
    const d = new Date();
    return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function addDaysISO(baseISO, days) {
    const d = new Date(baseISO + 'T00:00:00');
    d.setDate(d.getDate() + days);
    return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(val) {
    return '$' + (Number(val) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const locale = currentLang === 'fr' ? 'fr-FR' : currentLang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
    return new Date(y, m - 1, d).toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function isOverdue(item) {
    return item.status === 'rented' && item.currentRental?.dueDate && item.currentRental.dueDate < todayISO();
  }

  function overdueDays(dueDate) {
    if (!dueDate) return 0;
    const due = new Date(dueDate + 'T00:00:00');
    const now = new Date(todayISO() + 'T00:00:00');
    return Math.max(0, Math.round((now - due) / 86400000));
  }

  function effectiveStatus(item) {
    return isOverdue(item) ? 'overdue' : item.status || 'available';
  }

  function statusLabel(status) {
    const map = {
      available: t('statusAvailable'),
      rented: t('statusRented'),
      overdue: t('statusOverdue'),
      maintenance: t('statusMaintenance'),
    };
    return map[status] || status;
  }

  function showToast(msg) {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>${escapeHTML(msg)}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function createSampleData() {
    const today = todayISO();
    return [
      {
        id: uid(),
        name: 'Sony FX6 Full-Frame Cinema Camera',
        category: 'Cameras',
        brand: 'Sony',
        serial: 'CAM-FX6-01',
        dailyRate: 220,
        replacementValue: 6000,
        condition: 'Excellent',
        location: 'Vault A · Shelf 1',
        status: 'rented',
        image: '',
        notes: 'Includes Top Handle, 2x BP-U70 batteries, dual charger, and 2x 160GB CFexpress Type A cards.',
        currentRental: {
          renterName: 'Maya Lin / Horizon Studio',
          renterContact: 'maya@horizonstudio.co · 555-0148',
          rentedAt: addDaysISO(today, -3),
          dueDate: addDaysISO(today, 4),
          agreedRate: 220,
          paymentStatus: 'Paid in Full',
          notes: 'Commercial shoot downtown. Picked up with Pelican 1510.',
        },
        rentalHistory: [
          {
            renterName: 'Daniel Brooks',
            renterContact: '555-0193',
            rentedAt: addDaysISO(today, -18),
            dueDate: addDaysISO(today, -15),
            returnedAt: addDaysISO(today, -15),
            agreedRate: 220,
            paymentStatus: 'Paid in Full',
            notes: 'Returned clean, all cards formatted.',
          },
        ],
        updatedAt: Date.now() - 10000,
      },
      {
        id: uid(),
        name: 'Aputure LS 600d Pro LED Light',
        category: 'Lighting',
        brand: 'Aputure',
        serial: 'LGT-600D-02',
        dailyRate: 95,
        replacementValue: 1890,
        condition: 'Excellent',
        location: 'Lighting Bay · Rack B',
        status: 'available',
        image: '',
        notes: 'Includes control box, weatherproof head cable, Bowens hyper-reflector, and rolling case.',
        currentRental: null,
        rentalHistory: [
          {
            renterName: 'Chloe Vance',
            renterContact: 'chloe@vancemedia.com',
            rentedAt: addDaysISO(today, -10),
            dueDate: addDaysISO(today, -8),
            returnedAt: addDaysISO(today, -8),
            agreedRate: 95,
            paymentStatus: 'Paid in Full',
            notes: 'Used with Light Dome II.',
          },
        ],
        updatedAt: Date.now() - 20000,
      },
      {
        id: uid(),
        name: 'ARRI SkyPanel S60-C RGBWW',
        category: 'Lighting',
        brand: 'ARRI',
        serial: 'LGT-S60-01',
        dailyRate: 165,
        replacementValue: 5400,
        condition: 'Good',
        location: 'Lighting Bay · Rack A',
        status: 'rented',
        image: '',
        notes: 'Includes PSU, standard diffusion panel, and Chimera softbox.',
        currentRental: {
          renterName: 'Samir Patel / FrameOne',
          renterContact: 'samir@frameone.tv · 555-0177',
          rentedAt: addDaysISO(today, -5),
          dueDate: addDaysISO(today, -1),
          agreedRate: 165,
          paymentStatus: 'Deposit Paid',
          notes: 'Overnight studio rental — follow up on return.',
        },
        rentalHistory: [],
        updatedAt: Date.now() - 30000,
      },
      {
        id: uid(),
        name: 'Sony FE 24-70mm f/2.8 GM II',
        category: 'Lenses',
        brand: 'Sony',
        serial: 'LNS-2470-03',
        dailyRate: 65,
        replacementValue: 2298,
        condition: 'Excellent',
        location: 'Lens Cabinet · Drawer 2',
        status: 'available',
        image: '',
        notes: 'Includes 82mm UV filter, front/rear caps, and soft pouch.',
        currentRental: null,
        rentalHistory: [],
        updatedAt: Date.now() - 40000,
      },
      {
        id: uid(),
        name: 'Sennheiser MKH 416 Shotgun Mic Kit',
        category: 'Audio',
        brand: 'Sennheiser',
        serial: 'AUD-416-01',
        dailyRate: 45,
        replacementValue: 999,
        condition: 'Excellent',
        location: 'Audio Shelf · Bin 4',
        status: 'available',
        image: '',
        notes: 'Includes Rycote blimp, deadcat, K-Tek boom pole, and 25ft XLR.',
        currentRental: null,
        rentalHistory: [],
        updatedAt: Date.now() - 50000,
      },
      {
        id: uid(),
        name: 'Matthews C-Stand 40" w/ Turtle Base (Set of 2)',
        category: 'Grip & Stands',
        brand: 'Matthews',
        serial: 'GRP-CST-07',
        dailyRate: 25,
        replacementValue: 380,
        condition: 'Fair',
        location: 'Grip Cart #1',
        status: 'maintenance',
        image: '',
        notes: 'One gobo head knuckle needs tightening/replacement.',
        currentRental: null,
        rentalHistory: [],
        updatedAt: Date.now() - 60000,
      },
    ];
  }

  // Stats & Sidebar
  function updateStatsAndNav() {
    const total = gearList.length;
    const totalValue = gearList.reduce((acc, g) => acc + (Number(g.replacementValue) || 0), 0);
    const available = gearList.filter((g) => g.status === 'available').length;
    const rentedItems = gearList.filter((g) => g.status === 'rented');
    const overdueCount = rentedItems.filter((g) => isOverdue(g)).length;
    const maintenanceCount = gearList.filter((g) => g.status === 'maintenance').length;
    const dailyOut = rentedItems.reduce((acc, g) => acc + (Number(g.currentRental?.agreedRate ?? g.dailyRate) || 0), 0);
    const historyCount = gearList.reduce(
      (acc, g) => acc + (g.rentalHistory?.length || 0) + (g.status === 'rented' && g.currentRental ? 1 : 0),
      0
    );

    $('statTotal').textContent = total;
    $('statValueTotal').textContent = `${formatCurrency(totalValue)}`;
    $('statAvailable').textContent = available;
    $('statRented').textContent = rentedItems.length;
    $('statDailyOut').textContent = `${formatCurrency(dailyOut)}${t('perDayShort')}`;
    $('statAttention').textContent = overdueCount + maintenanceCount;
    $('statAttentionMeta').textContent = `${overdueCount} ${t('overdueLabel')}`;

    $('navCountAll').textContent = total;
    $('navCountRented').textContent = rentedItems.length;
    $('navCountHistory').textContent = historyCount;

    const counts = {};
    gearList.forEach((g) => (counts[g.category] = (counts[g.category] || 0) + 1));

    const catListEl = $('sidebarCategories');
    let html = `
      <button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" data-cat="all">
        <span>${escapeHTML(t('allCategories'))}</span>
        <span class="cat-count">${total}</span>
      </button>
    `;
    CATEGORIES.forEach((cat) => {
      html += `
        <button class="cat-btn ${currentCategory === cat ? 'active' : ''}" data-cat="${escapeHTML(cat)}">
          <span>${escapeHTML(tCat(cat))}</span>
          <span class="cat-count">${counts[cat] || 0}</span>
        </button>
      `;
    });
    catListEl.innerHTML = html;

    catListEl.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.cat;
        if (isMobile()) closeMobileSidebar();
        if (currentView !== 'inventory') switchView('inventory');
        else render();
      });
    });
  }

  function getFilteredGear() {
    const q = searchInput.value.trim().toLowerCase();
    const sortVal = sortSelect.value;

    const list = gearList.filter((item) => {
      if (currentCategory !== 'all' && item.category !== currentCategory) return false;
      const eff = effectiveStatus(item);
      if (currentStatusFilter !== 'all') {
        if (currentStatusFilter === 'rented' && item.status !== 'rented') return false;
        if (currentStatusFilter === 'overdue' && eff !== 'overdue') return false;
        if (currentStatusFilter === 'available' && item.status !== 'available') return false;
        if (currentStatusFilter === 'maintenance' && item.status !== 'maintenance') return false;
      }
      if (q) {
        const hay = [
          item.name,
          item.brand,
          item.serial,
          item.category,
          tCat(item.category),
          item.location,
          item.notes,
          item.currentRental?.renterName,
          item.currentRental?.renterContact,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortVal === 'name') return a.name.localeCompare(b.name);
      if (sortVal === 'rate-desc') return (Number(b.dailyRate) || 0) - (Number(a.dailyRate) || 0);
      if (sortVal === 'status') return effectiveStatus(a).localeCompare(effectiveStatus(b));
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });

    return list;
  }

  function render() {
    updateStatsAndNav();

    const hasItems = gearList.length > 0;
    summaryStrip.hidden = !hasItems;

    if (currentView === 'inventory') {
      const items = getFilteredGear();
      $('pageTitle').textContent = currentCategory === 'all' ? t('navAllGear') : tCat(currentCategory);
      $('topbarSubtitle').textContent = `${items.length} ${items.length === 1 ? t('itemsSingular') : t('itemsPlural')}`;
      toolbar.hidden = !hasItems;
      renderInventoryView(items);
    } else if (currentView === 'rentals') {
      const rented = gearList.filter((g) => g.status === 'rented' && g.currentRental);
      $('pageTitle').textContent = t('navActiveRentals');
      $('topbarSubtitle').textContent = `${rented.length} ${t('checkedOutCount')}`;
      toolbar.hidden = true;
      renderActiveRentalsView(rented);
    } else {
      $('pageTitle').textContent = t('navHistory');
      $('topbarSubtitle').textContent = t('allCheckouts');
      toolbar.hidden = true;
      renderHistoryView();
    }

    if (selectedGearId) {
      const found = gearList.find((g) => g.id === selectedGearId);
      if (found) renderInspectorContent(found);
      else closeInspector();
    }
  }

  function renderInventoryView(items) {
    if (items.length === 0) {
      contentArea.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
          </div>
          <h3>${gearList.length === 0 ? escapeHTML(t('emptyTitle')) : escapeHTML(t('emptyNoMatch'))}</h3>
          <p>${gearList.length === 0 ? escapeHTML(t('emptyDesc')) : escapeHTML(t('emptyNoMatchDesc'))}</p>
          <div style="display:flex;gap:8px;margin-top:4px">
            <button class="btn btn-primary" id="emptyAddBtn">${escapeHTML(t('addGearBtn'))}</button>
            ${gearList.length === 0 ? `<button class="btn btn-subtle" id="emptySamplesBtn">${escapeHTML(t('loadSamples'))}</button>` : ''}
          </div>
        </div>
      `;
      $('emptyAddBtn')?.addEventListener('click', () => openGearModal());
      $('emptySamplesBtn')?.addEventListener('click', loadSamples);
      return;
    }

    if (currentLayout === 'grid') {
      contentArea.innerHTML = `<div class="gear-grid">${items.map(renderGearCard).join('')}</div>`;
      bindCardDropZones();
    } else {
      contentArea.innerHTML = renderGearTable(items);
    }
    bindGearActionListeners();
  }

  function renderGearCard(item) {
    const eff = effectiveStatus(item);
    const over = isOverdue(item);
    const daysOver = over ? overdueDays(item.currentRental?.dueDate) : 0;
    const isSelected = selectedGearId === item.id;

    const imgHtml = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" />`
      : `<div class="gear-no-img">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
           <span>${escapeHTML(t('dropPhoto'))}</span>
         </div>`;

    const rentalBox =
      item.status === 'rented' && item.currentRental
        ? `<div class="rental-callout ${over ? 'overdue' : ''}">
             <strong>${escapeHTML(item.currentRental.renterName)}</strong>
             <span>${escapeHTML(t('duePrefix'))} ${formatDate(item.currentRental.dueDate)}${over ? ` · ${daysOver}d` : ''}</span>
           </div>`
        : `<div class="gear-meta">${escapeHTML(item.location || tCat(item.category))}</div>`;

    const primaryAction =
      item.status === 'rented'
        ? `<button class="btn btn-success btn-sm" data-action="return" data-id="${item.id}">${escapeHTML(t('returnBtn'))}</button>`
        : item.status === 'available'
        ? `<button class="btn btn-orange btn-sm" data-action="rent" data-id="${item.id}">${escapeHTML(t('rentOutBtn'))}</button>`
        : `<button class="btn btn-subtle btn-sm" data-action="available" data-id="${item.id}">${escapeHTML(t('setAvailableBtn'))}</button>`;

    return `
      <article class="gear-card ${isSelected ? 'selected' : ''}" data-action="detail" data-id="${item.id}" data-drop-id="${item.id}">
        <div class="gear-card-media">
          ${imgHtml}
          <span class="status-pill status-${eff}">${escapeHTML(statusLabel(eff))}</span>
        </div>
        <div class="gear-card-body">
          <div class="gear-title-row">
            <h3 class="gear-name">${escapeHTML(item.name)}</h3>
            <span class="gear-rate">${item.dailyRate ? formatCurrency(item.dailyRate) + t('perDayShort') : ''}</span>
          </div>
          <div class="gear-meta">${escapeHTML(item.brand || tCat(item.category))}${item.serial ? ' · #' + escapeHTML(item.serial) : ''}</div>
          ${rentalBox}
        </div>
        <div class="gear-card-actions">
          ${primaryAction}
          <button class="btn btn-subtle btn-sm" data-action="edit" data-id="${item.id}">${escapeHTML(t('editBtn'))}</button>
        </div>
      </article>
    `;
  }

  function renderGearTable(items) {
    const rows = items
      .map((item) => {
        const eff = effectiveStatus(item);
        const thumb = item.image
          ? `<img class="table-thumb" src="${escapeHTML(item.image)}" alt="" />`
          : `<div class="table-thumb">📷</div>`;
        const renterInfo =
          item.status === 'rented' && item.currentRental
            ? `<div><strong>${escapeHTML(item.currentRental.renterName)}</strong></div>
               <div class="field-hint">${escapeHTML(t('duePrefix'))} ${formatDate(item.currentRental.dueDate)}</div>`
            : `<span class="field-hint">${escapeHTML(item.location || t('inStudio'))}</span>`;

        const actionBtn =
          item.status === 'rented'
            ? `<button class="btn btn-success btn-sm" data-action="return" data-id="${item.id}">${escapeHTML(t('returnBtn'))}</button>`
            : item.status === 'available'
            ? `<button class="btn btn-orange btn-sm" data-action="rent" data-id="${item.id}">${escapeHTML(t('rentOutBtn'))}</button>`
            : `<button class="btn btn-subtle btn-sm" data-action="available" data-id="${item.id}">${escapeHTML(t('setAvailableBtn'))}</button>`;

        return `
          <tr data-action="detail" data-id="${item.id}">
            <td>
              <div class="table-item-cell">
                ${thumb}
                <div>
                  <div><strong>${escapeHTML(item.name)}</strong></div>
                  <div class="field-hint">${escapeHTML(item.brand || '')} ${item.serial ? '· #' + escapeHTML(item.serial) : ''}</div>
                </div>
              </div>
            </td>
            <td>${escapeHTML(tCat(item.category))}</td>
            <td><span class="status-pill status-${eff}">${escapeHTML(statusLabel(eff))}</span></td>
            <td>${item.dailyRate ? formatCurrency(item.dailyRate) + t('perDayShort') : '—'}</td>
            <td>${renterInfo}</td>
            <td>
              <div class="table-actions">
                ${actionBtn}
                <button class="btn btn-subtle btn-sm" data-action="edit" data-id="${item.id}">${escapeHTML(t('editBtn'))}</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="table-wrap">
        <table class="gear-table">
          <thead>
            <tr>
              <th>${escapeHTML(t('thProduct'))}</th>
              <th>${escapeHTML(t('thCategory'))}</th>
              <th>${escapeHTML(t('thStatus'))}</th>
              <th>${escapeHTML(t('thRate'))}</th>
              <th>${escapeHTML(t('thRentedLocation'))}</th>
              <th style="text-align:end">${escapeHTML(t('thActions'))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderActiveRentalsView(rented) {
    const sorted = [...rented].sort((a, b) =>
      (a.currentRental.dueDate || '9999').localeCompare(b.currentRental.dueDate || '9999')
    );

    if (sorted.length === 0) {
      contentArea.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHTML(t('noActiveRentals'))}</h3>
          <p>${escapeHTML(t('noActiveRentalsDesc'))}</p>
        </div>
      `;
      return;
    }

    const rows = sorted
      .map((item) => {
        const r = item.currentRental;
        const over = isOverdue(item);
        const days = overdueDays(r.dueDate);
        return `
          <tr data-action="detail" data-id="${item.id}">
            <td>
              <div class="table-item-cell">
                ${item.image ? `<img class="table-thumb" src="${escapeHTML(item.image)}" alt="" />` : `<div class="table-thumb">📷</div>`}
                <div>
                  <div><strong>${escapeHTML(item.name)}</strong></div>
                  <div class="field-hint">${escapeHTML(tCat(item.category))}</div>
                </div>
              </div>
            </td>
            <td>
              <div><strong>${escapeHTML(r.renterName)}</strong></div>
              <div class="field-hint">${escapeHTML(r.renterContact || '—')}</div>
            </td>
            <td>${formatDate(r.rentedAt)}</td>
            <td>
              <div>${formatDate(r.dueDate)}</div>
              ${over ? `<span class="status-pill status-overdue">${days}d</span>` : ''}
            </td>
            <td>${formatCurrency(r.agreedRate ?? item.dailyRate)}${t('perDayShort')} · ${escapeHTML(tPay(r.paymentStatus))}</td>
            <td>
              <div class="table-actions">
                <button class="btn btn-success btn-sm" data-action="return" data-id="${item.id}">${escapeHTML(t('returnBtn'))}</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    contentArea.innerHTML = `
      <div class="table-wrap">
        <table class="gear-table">
          <thead>
            <tr>
              <th>${escapeHTML(t('thGear'))}</th>
              <th>${escapeHTML(t('thRentedTo'))}</th>
              <th>${escapeHTML(t('thRentedDate'))}</th>
              <th>${escapeHTML(t('thDueDate'))}</th>
              <th>${escapeHTML(t('thRatePayment'))}</th>
              <th style="text-align:end">${escapeHTML(t('thActions'))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
    bindGearActionListeners();
  }

  function renderHistoryView() {
    const entries = [];
    gearList.forEach((item) => {
      if (item.status === 'rented' && item.currentRental) {
        entries.push({ gearId: item.id, gearName: item.name, category: item.category, active: true, ...item.currentRental });
      }
      (item.rentalHistory || []).forEach((h) => {
        entries.push({ gearId: item.id, gearName: item.name, category: item.category, active: false, ...h });
      });
    });
    entries.sort((a, b) => (b.rentedAt || '').localeCompare(a.rentedAt || ''));

    if (entries.length === 0) {
      contentArea.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHTML(t('noHistory'))}</h3>
          <p>${escapeHTML(t('noHistoryDesc'))}</p>
        </div>
      `;
      return;
    }

    const rows = entries
      .map(
        (e) => `
        <tr data-action="detail" data-id="${e.gearId}">
          <td><strong>${escapeHTML(e.gearName)}</strong><div class="field-hint">${escapeHTML(tCat(e.category))}</div></td>
          <td><strong>${escapeHTML(e.renterName)}</strong><div class="field-hint">${escapeHTML(e.renterContact || '')}</div></td>
          <td>${formatDate(e.rentedAt)}</td>
          <td>${e.active ? `<span class="status-pill status-rented">${escapeHTML(t('duePrefix'))} ${formatDate(e.dueDate)}</span>` : formatDate(e.returnedAt)}</td>
          <td>${formatCurrency(e.agreedRate)}${t('perDayShort')} · ${escapeHTML(tPay(e.paymentStatus))}</td>
          <td class="field-hint">${escapeHTML(e.notes || '—')}</td>
        </tr>
      `
      )
      .join('');

    contentArea.innerHTML = `
      <div class="table-wrap">
        <table class="gear-table">
          <thead>
            <tr>
              <th>${escapeHTML(t('thGear'))}</th>
              <th>${escapeHTML(t('thRenter'))}</th>
              <th>${escapeHTML(t('thRentedDate'))}</th>
              <th>${escapeHTML(t('thReturnedStatus'))}</th>
              <th>${escapeHTML(t('thRatePayment'))}</th>
              <th>${escapeHTML(t('thNotes'))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
    bindGearActionListeners();
  }

  function bindGearActionListeners() {
    contentArea.querySelectorAll('[data-action]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const { action, id } = el.dataset;
        if (action === 'edit') openGearModal(id);
        else if (action === 'rent') openRentModal(id);
        else if (action === 'return') returnGear(id);
        else if (action === 'available') setGearAvailable(id);
        else if (action === 'detail') openInspector(id);
      });
    });
  }

  function bindCardDropZones() {
    contentArea.querySelectorAll('[data-drop-id]').forEach((card) => {
      card.addEventListener('dragover', (e) => {
        e.preventDefault();
        card.classList.add('drop-zone-active');
      });
      card.addEventListener('dragleave', () => card.classList.remove('drop-zone-active'));
      card.addEventListener('drop', async (e) => {
        e.preventDefault();
        card.classList.remove('drop-zone-active');
        const file = e.dataTransfer?.files?.[0];
        if (!file || !file.type.startsWith('image/')) return;
        const id = card.dataset.dropId;
        const item = gearList.find((g) => g.id === id);
        if (!item) return;
        try {
          const compressed = await compressImageFile(file);
          item.image = await uploadPhotoIfPossible(compressed, item.id);
          item.updatedAt = Date.now();
          await upsertGearToDB(item);
          render();
          showToast(`${t('toastPhotoUpdated')} ${item.name}`);
        } catch {
          showToast(t('toastInvalidFile'));
        }
      });
    });
  }

  // Slide-out Inspector
  function openInspector(id) {
    const item = gearList.find((g) => g.id === id);
    if (!item) return;
    selectedGearId = id;
    inspectorPanel.hidden = false;
    renderInspectorContent(item);
    document.querySelectorAll('.gear-card').forEach((c) => c.classList.toggle('selected', c.dataset.id === id));
  }

  function closeInspector() {
    selectedGearId = null;
    inspectorPanel.hidden = true;
    document.querySelectorAll('.gear-card.selected').forEach((c) => c.classList.remove('selected'));
  }

  function renderInspectorContent(item) {
    const eff = effectiveStatus(item);
    const over = isOverdue(item);

    const imgHtml = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />`
      : `<div class="gear-no-img"><span>${escapeHTML(t('noPhoto'))}</span></div>`;

    const rentalBlock =
      item.status === 'rented' && item.currentRental
        ? `<div class="rental-callout ${over ? 'overdue' : ''}">
             <strong>${escapeHTML(t('rentedToPrefix'))}: ${escapeHTML(item.currentRental.renterName)}</strong>
             <span>${escapeHTML(item.currentRental.renterContact || t('noContact'))}</span>
             <span>${escapeHTML(t('outPrefix'))} ${formatDate(item.currentRental.rentedAt)} → ${escapeHTML(t('duePrefix'))} ${formatDate(item.currentRental.dueDate)}</span>
             <span>${formatCurrency(item.currentRental.agreedRate)}${t('perDayShort')} · ${escapeHTML(tPay(item.currentRental.paymentStatus))}</span>
             ${item.currentRental.notes ? `<span>${escapeHTML(item.currentRental.notes)}</span>` : ''}
           </div>`
        : '';

    const historyHtml = (item.rentalHistory || []).length
      ? item.rentalHistory
          .map(
            (h) => `
          <div class="history-item">
            <div>
              <strong>${escapeHTML(h.renterName)}</strong>
              <div class="field-hint">${escapeHTML(h.notes || h.renterContact || '')}</div>
            </div>
            <div style="text-align:end">
              <div>${formatDate(h.rentedAt)}</div>
              <div class="field-hint">${escapeHTML(t('backPrefix'))} ${formatDate(h.returnedAt)}</div>
            </div>
          </div>`
          )
          .join('')
      : `<div class="field-hint">${escapeHTML(t('noPastRentals'))}</div>`;

    $('inspectorBody').innerHTML = `
      <div class="inspector-photo">${imgHtml}</div>
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px">
          <span class="status-pill status-${eff}">${escapeHTML(statusLabel(eff))}</span>
          <span class="field-hint">${escapeHTML(tCat(item.category))}</span>
        </div>
        <h3 style="font-size:16px;font-weight:600;letter-spacing:-0.01em">${escapeHTML(item.name)}</h3>
      </div>

      ${rentalBlock}

      <div class="inspector-specs">
        <div class="spec-item"><span>${escapeHTML(t('specBrand'))}</span>${escapeHTML(item.brand || '—')}</div>
        <div class="spec-item"><span>${escapeHTML(t('specSerial'))}</span>${escapeHTML(item.serial || '—')}</div>
        <div class="spec-item"><span>${escapeHTML(t('specRate'))}</span>${item.dailyRate ? formatCurrency(item.dailyRate) + t('perDayShort') : '—'}</div>
        <div class="spec-item"><span>${escapeHTML(t('specValue'))}</span>${item.replacementValue ? formatCurrency(item.replacementValue) : '—'}</div>
        <div class="spec-item"><span>${escapeHTML(t('specCondition'))}</span>${escapeHTML(tCond(item.condition || 'Good'))}</div>
        <div class="spec-item"><span>${escapeHTML(t('specLocation'))}</span>${escapeHTML(item.location || '—')}</div>
      </div>

      ${item.notes ? `<div class="spec-item"><span>${escapeHTML(t('specNotes'))}</span>${escapeHTML(item.notes)}</div>` : ''}

      <div>
        <div class="field-label" style="margin-bottom:6px">${escapeHTML(t('pastHistoryHeading'))}</div>
        <div class="history-list">${historyHtml}</div>
      </div>
    `;

    const primaryBtn =
      item.status === 'rented'
        ? `<button class="btn btn-success btn-sm" id="inspReturnBtn">${escapeHTML(t('markReturnedBtn'))}</button>`
        : item.status === 'available'
        ? `<button class="btn btn-orange btn-sm" id="inspRentBtn">${escapeHTML(t('rentOutBtn'))}</button>`
        : `<button class="btn btn-subtle btn-sm" id="inspAvailBtn">${escapeHTML(t('setAvailableBtn'))}</button>`;

    $('inspectorActionBar').innerHTML = `
      ${primaryBtn}
      <div style="display:flex;gap:4px">
        <button class="icon-tool-btn" id="inspShareBtn" title="Copy Summary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
        </button>
        <button class="icon-tool-btn" id="inspEditBtn" title="${escapeHTML(t('editBtn'))}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        </button>
        <button class="icon-tool-btn" id="inspDeleteBtn" title="${escapeHTML(t('deleteBtn'))}" style="color:var(--red)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>
    `;

    $('inspRentBtn')?.addEventListener('click', () => openRentModal(item.id));
    $('inspReturnBtn')?.addEventListener('click', () => returnGear(item.id));
    $('inspAvailBtn')?.addEventListener('click', () => setGearAvailable(item.id));
    $('inspEditBtn')?.addEventListener('click', () => openGearModal(item.id));
    $('inspShareBtn')?.addEventListener('click', () => {
      const summary = `${item.name} (${statusLabel(eff)}) — ${item.dailyRate ? formatCurrency(item.dailyRate) + t('perDayFull') : t('noRate')}${item.currentRental ? ` · ${t('rentedToPrefix')}: ${item.currentRental.renterName} (${t('duePrefix')} ${item.currentRental.dueDate})` : ''}`;
      navigator.clipboard?.writeText(summary);
      showToast(t('toastCopied'));
    });
    $('inspDeleteBtn')?.addEventListener('click', async () => {
      if (!confirm(t('confirmDelete'))) return;
      gearList = gearList.filter((g) => g.id !== item.id);
      closeInspector();
      await deleteGearFromDB(item.id);
      render();
      showToast(t('toastDeleted'));
    });
  }

  // Add / Edit Sheet
  function updateImagePreview(src) {
    const img = $('imagePreviewImg');
    const ph = $('imagePlaceholder');
    const rm = $('removeImageBtn');
    if (src) {
      img.src = src;
      img.hidden = false;
      ph.hidden = true;
      rm.hidden = false;
    } else {
      img.src = '';
      img.hidden = true;
      ph.hidden = false;
      rm.hidden = true;
    }
  }

  function openGearModal(id = null) {
    $('gearForm').reset();
    pendingImageData = '';

    if (id) {
      const item = gearList.find((g) => g.id === id);
      if (!item) return;
      $('gearModalTitle').textContent = t('editGearTitle');
      $('gearId').value = item.id;
      $('gearName').value = item.name || '';
      $('gearCategory').value = item.category || 'Cameras';
      $('gearStatus').value = item.status || 'available';
      $('gearBrand').value = item.brand || '';
      $('gearSerial').value = item.serial || '';
      $('gearRate').value = item.dailyRate ?? '';
      $('gearValue').value = item.replacementValue ?? '';
      $('gearCondition').value = item.condition || 'Excellent';
      $('gearLocation').value = item.location || '';
      $('gearNotes').value = item.notes || '';
      pendingImageData = item.image || '';
      if (item.image && item.image.startsWith('http')) $('gearImageUrl').value = item.image;
      updateImagePreview(pendingImageData);
      $('deleteGearBtn').hidden = false;
    } else {
      $('gearModalTitle').textContent = t('addGearTitle');
      $('gearId').value = '';
      $('gearStatus').value = 'available';
      $('gearCondition').value = 'Excellent';
      if (currentCategory !== 'all') $('gearCategory').value = currentCategory;
      updateImagePreview('');
      $('deleteGearBtn').hidden = true;
    }

    $('gearModalBackdrop').hidden = false;
    if (!isMobile()) $('gearName').focus();
  }

  async function handleSaveGear(e) {
    e.preventDefault();
    const id = $('gearId').value;
    const itemId = id || uid();
    const urlInput = $('gearImageUrl').value.trim();
    let finalImage = pendingImageData || urlInput || '';
    if (finalImage.startsWith('data:image/')) {
      finalImage = await uploadPhotoIfPossible(finalImage, itemId);
    }

    const data = {
      name: $('gearName').value.trim(),
      category: $('gearCategory').value,
      status: $('gearStatus').value,
      brand: $('gearBrand').value.trim(),
      serial: $('gearSerial').value.trim(),
      dailyRate: Number($('gearRate').value) || 0,
      replacementValue: Number($('gearValue').value) || 0,
      condition: $('gearCondition').value,
      location: $('gearLocation').value.trim(),
      notes: $('gearNotes').value.trim(),
      image: finalImage,
      updatedAt: Date.now(),
    };
    if (!data.name) return;

    let savedItem;
    if (id) {
      const idx = gearList.findIndex((g) => g.id === id);
      if (idx !== -1) {
        const existing = gearList[idx];
        savedItem = { ...existing, ...data, currentRental: data.status === 'rented' ? existing.currentRental : null };
        gearList[idx] = savedItem;
      }
      showToast(t('toastSaved'));
    } else {
      savedItem = { id: itemId, ...data, currentRental: null, rentalHistory: [] };
      gearList.unshift(savedItem);
      showToast(t('toastAdded'));
    }

    if (savedItem) await upsertGearToDB(savedItem);
    $('gearModalBackdrop').hidden = true;
    render();
  }

  // Rent Out Sheet
  function openRentModal(id) {
    const item = gearList.find((g) => g.id === id);
    if (!item) return;

    $('rentForm').reset();
    $('rentGearId').value = item.id;
    $('rentDate').value = todayISO();
    $('rentDueDate').value = addDaysISO(todayISO(), 2);
    $('rentAgreedRate').value = item.dailyRate || '';

    $('rentGearBanner').innerHTML = `
      ${item.image ? `<img class="table-thumb" src="${escapeHTML(item.image)}" alt="" />` : `<div class="table-thumb">📷</div>`}
      <div>
        <div><strong>${escapeHTML(item.name)}</strong></div>
        <div class="field-hint">${escapeHTML(tCat(item.category))} · ${item.dailyRate ? formatCurrency(item.dailyRate) + t('perDayFull') : t('noRate')}</div>
      </div>
    `;

    $('rentModalBackdrop').hidden = false;
    if (!isMobile()) $('renterName').focus();
  }

  async function handleConfirmRent(e) {
    e.preventDefault();
    const id = $('rentGearId').value;
    const item = gearList.find((g) => g.id === id);
    if (!item) return;

    item.status = 'rented';
    item.currentRental = {
      renterName: $('renterName').value.trim(),
      renterContact: $('renterContact').value.trim(),
      rentedAt: $('rentDate').value,
      dueDate: $('rentDueDate').value,
      agreedRate: Number($('rentAgreedRate').value) || item.dailyRate || 0,
      paymentStatus: $('rentPaymentStatus').value,
      notes: $('rentNotes').value.trim(),
    };
    item.updatedAt = Date.now();

    await upsertGearToDB(item);
    $('rentModalBackdrop').hidden = true;
    render();
    showToast(`${t('toastCheckedOut')} ${item.currentRental.renterName}`);
  }

  async function returnGear(id) {
    const item = gearList.find((g) => g.id === id);
    if (!item) return;
    if (item.currentRental) {
      item.rentalHistory = item.rentalHistory || [];
      item.rentalHistory.unshift({ ...item.currentRental, returnedAt: todayISO() });
    }
    item.currentRental = null;
    item.status = 'available';
    item.updatedAt = Date.now();

    await upsertGearToDB(item);
    render();
    showToast(`${item.name} — ${t('toastReturned')}`);
  }

  async function setGearAvailable(id) {
    const item = gearList.find((g) => g.id === id);
    if (!item) return;
    item.status = 'available';
    item.updatedAt = Date.now();
    await upsertGearToDB(item);
    render();
    showToast(`${item.name} — ${t('toastAvailable')}`);
  }

  // Command Palette
  function getCommandItems(query) {
    const q = query.trim().toLowerCase();
    const actions = [
      { label: t('cmdAdd'), sub: '⌘N', run: () => openGearModal() },
      { label: t('navAllGear'), sub: t('library'), run: () => switchView('inventory') },
      { label: t('navActiveRentals'), sub: t('library'), run: () => switchView('rentals') },
      { label: t('navHistory'), sub: t('library'), run: () => switchView('history') },
      { label: t('cmdTheme'), sub: 'Appearance', run: toggleTheme },
      { label: 'English (EN)', sub: 'Language', run: () => applyLanguage('en') },
      { label: 'Français (FR)', sub: 'Langue', run: () => applyLanguage('fr') },
      { label: 'العربية (AR)', sub: 'اللغة', run: () => applyLanguage('ar') },
      { label: t('cmdShortcuts'), sub: '⌘/', run: () => ($('shortcutsBackdrop').hidden = false) },
    ];

    const gearMatches = gearList.map((g) => ({
      label: g.name,
      sub: `${tCat(g.category)} · ${statusLabel(effectiveStatus(g))}${g.currentRental ? ' · ' + g.currentRental.renterName : ''}`,
      run: () => {
        switchView('inventory');
        openInspector(g.id);
      },
    }));

    return [...actions, ...gearMatches]
      .filter((c) => !q || c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q))
      .slice(0, 12);
  }

  function renderCmdResults() {
    const items = getCommandItems($('cmdInput').value);
    cmdActiveIndex = Math.min(cmdActiveIndex, Math.max(0, items.length - 1));
    $('cmdResults').innerHTML = items.length
      ? items
          .map(
            (c, i) => `
          <div class="cmd-item ${i === cmdActiveIndex ? 'active' : ''}" data-idx="${i}">
            <span>${escapeHTML(c.label)}</span>
            <span class="cmd-sub">${escapeHTML(c.sub)}</span>
          </div>`
          )
          .join('')
      : `<div class="field-hint" style="padding:12px">${escapeHTML(t('cmdNoResults'))}</div>`;

    $('cmdResults').querySelectorAll('.cmd-item').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.idx);
        $('cmdBackdrop').hidden = true;
        items[idx]?.run();
      });
    });
  }

  function openCmdPalette() {
    $('cmdInput').value = '';
    cmdActiveIndex = 0;
    $('cmdBackdrop').hidden = false;
    renderCmdResults();
    $('cmdInput').focus();
  }

  async function loadSamples() {
    if (gearList.length > 0 && !confirm(t('confirmSamples'))) return;
    gearList = [...createSampleData(), ...gearList];
    await saveAllGearToDB(gearList);
    render();
    showToast(t('toastSamples'));
  }

  function switchView(view) {
    currentView = view;
    document.querySelectorAll('.nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === view));
    if (isMobile()) closeMobileSidebar();
    render();
  }

  function setupEvents() {
    $('toggleSidebarBtn').addEventListener('click', () => {
      if (isMobile()) {
        if (sidebar.classList.contains('mobile-open')) closeMobileSidebar();
        else openMobileSidebar();
      } else {
        sidebar.classList.toggle('collapsed');
      }
    });
    sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    $('themeToggleBtn').addEventListener('click', toggleTheme);
    $('cmdPaletteBtn').addEventListener('click', openCmdPalette);
    $('shortcutsBtn').addEventListener('click', () => ($('shortcutsBackdrop').hidden = false));
    $('closeShortcutsModal').addEventListener('click', () => ($('shortcutsBackdrop').hidden = true));
    $('closeInspectorBtn').addEventListener('click', closeInspector);

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLayout = btn.dataset.layout;
        document.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
    });

    $('statusPills').querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentStatusFilter = btn.dataset.status;
        $('statusPills').querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
    });

    searchInput.addEventListener('input', render);
    sortSelect.addEventListener('change', render);

    $('addGearBtn').addEventListener('click', () => openGearModal());
    $('closeGearModal').addEventListener('click', () => ($('gearModalBackdrop').hidden = true));
    $('cancelGearModal').addEventListener('click', () => ($('gearModalBackdrop').hidden = true));
    $('gearForm').addEventListener('submit', handleSaveGear);
    $('deleteGearBtn').addEventListener('click', async () => {
      const id = $('gearId').value;
      if (!id || !confirm(t('confirmDelete'))) return;
      gearList = gearList.filter((g) => g.id !== id);
      if (selectedGearId === id) closeInspector();
      await deleteGearFromDB(id);
      $('gearModalBackdrop').hidden = true;
      render();
      showToast(t('toastDeleted'));
    });

    $('closeRentModal').addEventListener('click', () => ($('rentModalBackdrop').hidden = true));
    $('cancelRentModal').addEventListener('click', () => ($('rentModalBackdrop').hidden = true));
    $('rentForm').addEventListener('submit', handleConfirmRent);

    ['gearModalBackdrop', 'rentModalBackdrop', 'cmdBackdrop', 'shortcutsBackdrop'].forEach((id) => {
      $(id).addEventListener('click', (e) => {
        if (e.target === $(id)) $(id).hidden = true;
      });
    });

    const dropZone = $('photoDropZone');
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drop-zone-active');
    });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drop-zone-active'));
    dropZone.addEventListener('drop', async (e) => {
      e.preventDefault();
      dropZone.classList.remove('drop-zone-active');
      const file = e.dataTransfer?.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;
      pendingImageData = await compressImageFile(file);
      $('gearImageUrl').value = '';
      updateImagePreview(pendingImageData);
    });

    $('gearImageInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      pendingImageData = await compressImageFile(file);
      $('gearImageUrl').value = '';
      updateImagePreview(pendingImageData);
    });

    $('gearImageUrl').addEventListener('input', (e) => {
      const url = e.target.value.trim();
      if (url) {
        pendingImageData = '';
        updateImagePreview(url);
      } else if (!pendingImageData) {
        updateImagePreview('');
      }
    });

    $('removeImageBtn').addEventListener('click', () => {
      pendingImageData = '';
      $('gearImageUrl').value = '';
      $('gearImageInput').value = '';
      updateImagePreview('');
    });

    $('loadSamplesBtn').addEventListener('click', loadSamples);

    $('clearAllBtn').addEventListener('click', async () => {
      if (gearList.length === 0) return;
      if (!confirm(t('confirmClearAll'))) return;
      closeInspector();
      await clearAllGearFromDB();
      render();
      showToast(t('toastCleared'));
    });

    $('lockAppBtn').addEventListener('click', () => {
      localStorage.removeItem(AUTH_KEY);
      closeInspector();
      $('appStage').hidden = true;
      $('authOverlay').hidden = false;
      $('authPass').value = '';
      $('authError').hidden = true;
    });

    $('authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const user = $('authUser').value.trim().toLowerCase();
      const pass = $('authPass').value;
      if (user === AUTH_USER && sha256Hex(pass) === AUTH_PASS_HASH) {
        localStorage.setItem(AUTH_KEY, AUTH_PASS_HASH);
        $('authError').hidden = true;
        await unlockApp();
      } else {
        $('authError').textContent = t('authInvalid');
        $('authError').hidden = false;
        $('authPass').select();
      }
    });

    document.addEventListener('visibilitychange', async () => {
      if (!document.hidden && !$('appStage').hidden) {
        gearList = await loadGearFromDB();
        render();
      }
    });

    $('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(gearList, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `studiovault-backup-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(t('toastExported'));
    });

    $('importDataInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!Array.isArray(parsed)) throw new Error('Invalid');
        gearList = parsed;
        await saveAllGearToDB(gearList);
        render();
        showToast(`${t('toastImported')}: ${parsed.length}`);
      } catch {
        showToast(t('toastInvalidFile'));
      }
      e.target.value = '';
    });

    $('cmdInput').addEventListener('input', () => {
      cmdActiveIndex = 0;
      renderCmdResults();
    });

    $('cmdInput').addEventListener('keydown', (e) => {
      const items = getCommandItems($('cmdInput').value);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdActiveIndex = (cmdActiveIndex + 1) % Math.max(1, items.length);
        renderCmdResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdActiveIndex = (cmdActiveIndex - 1 + items.length) % Math.max(1, items.length);
        renderCmdResults();
      } else if (e.key === 'Enter' && items[cmdActiveIndex]) {
        e.preventDefault();
        $('cmdBackdrop').hidden = true;
        items[cmdActiveIndex].run();
      }
    });

    document.addEventListener('keydown', (e) => {
      const meta = e.metaKey || e.ctrlKey;
      if (e.key === 'Escape') {
        if (!$('cmdBackdrop').hidden) $('cmdBackdrop').hidden = true;
        else if (!$('shortcutsBackdrop').hidden) $('shortcutsBackdrop').hidden = true;
        else if (!$('gearModalBackdrop').hidden) $('gearModalBackdrop').hidden = true;
        else if (!$('rentModalBackdrop').hidden) $('rentModalBackdrop').hidden = true;
        else if (!inspectorPanel.hidden) closeInspector();
        else if (sidebar.classList.contains('mobile-open')) closeMobileSidebar();
        return;
      }

      if (meta && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmdPalette();
      } else if (meta && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        openGearModal();
      } else if (meta && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (meta && e.key === '/') {
        e.preventDefault();
        $('shortcutsBackdrop').hidden = !$('shortcutsBackdrop').hidden;
      } else if (meta && e.key === '1') {
        e.preventDefault();
        document.querySelector('.seg-btn[data-layout="grid"]')?.click();
      } else if (meta && e.key === '2') {
        e.preventDefault();
        document.querySelector('.seg-btn[data-layout="list"]')?.click();
      }
    });
  }

  async function unlockApp() {
    $('authOverlay').hidden = true;
    $('appStage').hidden = false;
    gearList = await loadGearFromDB();
    render();
  }

  async function init() {
    applyTheme(localStorage.getItem(THEME_KEY));
    setupEvents();
    applyLanguage(currentLang);
    if (localStorage.getItem(AUTH_KEY) === AUTH_PASS_HASH) {
      await unlockApp();
    } else {
      $('authOverlay').hidden = false;
      $('appStage').hidden = true;
    }
  }

  init();
})();
