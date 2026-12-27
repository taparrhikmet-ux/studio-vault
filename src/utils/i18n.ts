import type { EffectiveGearStatus, LangCode } from '../types';

export interface TranslationDict {
  library: string;
  navAllGear: string;
  navActiveRentals: string;
  navHistory: string;
  categories: string;
  allCategories: string;
  exportBtn: string;
  importBtn: string;
  clearAllTitle: string;
  lockAppTitle: string;
  shortcutsTitleAttr: string;
  searchPlaceholder: string;
  addGearBtn: string;
  statTotal: string;
  statAvailable: string;
  statRented: string;
  statAttention: string;
  overdueLabel: string;
  filterAll: string;
  statusAvailable: string;
  statusRented: string;
  statusOverdue: string;
  statusMaintenance: string;
  sortUpdated: string;
  sortName: string;
  sortRate: string;
  sortStatus: string;
  loadSamples: string;
  inspectorTitle: string;
  addGearTitle: string;
  editGearTitle: string;
  dropPhoto: string;
  productPhoto: string;
  chooseFile: string;
  removeBtn: string;
  imageUrlPlaceholder: string;
  photoHint: string;
  productNameLabel: string;
  productNamePlaceholder: string;
  categoryLabel: string;
  availabilityLabel: string;
  brandLabel: string;
  brandPlaceholder: string;
  serialLabel: string;
  serialPlaceholder: string;
  dailyRateLabel: string;
  valueLabel: string;
  conditionLabel: string;
  condExcellent: string;
  condGood: string;
  condFair: string;
  condRepair: string;
  locationLabel: string;
  locationPlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  deleteBtn: string;
  cancelBtn: string;
  saveGearBtn: string;
  rentModalTitle: string;
  renterNameLabel: string;
  renterNamePlaceholder: string;
  renterContactLabel: string;
  renterContactPlaceholder: string;
  rentDateLabel: string;
  dueDateLabel: string;
  paymentStatusLabel: string;
  payUnpaid: string;
  payDeposit: string;
  payFull: string;
  rentNotesLabel: string;
  rentNotesPlaceholder: string;
  confirmCheckoutBtn: string;
  cmdPlaceholder: string;
  shortcutsTitle: string;
  scAdd: string;
  scSearch: string;
  scCmd: string;
  scView: string;
  scHelp: string;
  scEsc: string;
  itemsSingular: string;
  itemsPlural: string;
  checkedOutCount: string;
  allCheckouts: string;
  emptyTitle: string;
  emptyNoMatch: string;
  emptyDesc: string;
  emptyNoMatchDesc: string;
  noActiveRentals: string;
  noActiveRentalsDesc: string;
  noHistory: string;
  noHistoryDesc: string;
  noPhoto: string;
  rentOutBtn: string;
  returnBtn: string;
  markReturnedBtn: string;
  setAvailableBtn: string;
  editBtn: string;
  duePrefix: string;
  outPrefix: string;
  backPrefix: string;
  rentedToPrefix: string;
  inStudio: string;
  noContact: string;
  noRate: string;
  perDayShort: string;
  perDayFull: string;
  thProduct: string;
  thCategory: string;
  thStatus: string;
  thRate: string;
  thRentedLocation: string;
  thActions: string;
  thGear: string;
  thRentedTo: string;
  thRentedDate: string;
  thDueDate: string;
  thRatePayment: string;
  thRenter: string;
  thReturnedStatus: string;
  thNotes: string;
  specBrand: string;
  specSerial: string;
  specRate: string;
  specValue: string;
  specCondition: string;
  specLocation: string;
  specNotes: string;
  pastHistoryHeading: string;
  noPastRentals: string;
  copySummary: string;
  catMap: Record<string, string>;
  toastSaved: string;
  toastAdded: string;
  toastDeleted: string;
  toastCheckedOut: string;
  toastReturned: string;
  toastAvailable: string;
  toastPhotoUpdated: string;
  toastCopied: string;
  toastSamples: string;
  toastExported: string;
  toastImported: string;
  toastInvalidFile: string;
  confirmDelete: string;
  confirmDeleteTitle: string;
  confirmSamples: string;
  confirmSamplesTitle: string;
  confirmSamplesBtn: string;
  cmdAdd: string;
  cmdTheme: string;
  cmdShortcuts: string;
  cmdNoResults: string;
  authSubtitle: string;
  authUserLabel: string;
  authPassLabel: string;
  authPassPlaceholder: string;
  authSignInBtn: string;
  authInvalid: string;
  confirmClearAll: string;
  confirmClearAllTitle: string;
  confirmClearAllBtn: string;
  toastCleared: string;
  toastSyncError: string;
  clearFilters: string;
  navClients: string;
  clientsSubtitle: string;
  authModeAdmin: string;
  authModeClient: string;
  authClientSubtitle: string;
  authClientSignInBtn: string;
  authClientInvalid: string;
  addClientBtn: string;
  editClientTitle: string;
  addClientTitle: string;
  clientNameLabel: string;
  clientNamePlaceholder: string;
  clientCompanyLabel: string;
  clientCompanyPlaceholder: string;
  clientUsernameLabel: string;
  clientPasswordLabel: string;
  clientPasswordHint: string;
  clientGenerateCode: string;
  clientAccessCodeLabel: string;
  clientActiveLabel: string;
  clientActiveStatus: string;
  clientDisabledStatus: string;
  clientEmailLabel: string;
  clientPhoneLabel: string;
  clientNotesLabel: string;
  saveClientBtn: string;
  previewPortalBtn: string;
  copyInviteBtn: string;
  sendReminderBtn: string;
  sendMessageBtn: string;
  noClientsTitle: string;
  noClientsDesc: string;
  clientCountActive: string;
  clientHistoryCount: string;
  confirmDeleteClientTitle: string;
  confirmDeleteClient: string;
  toastClientAdded: string;
  toastClientSaved: string;
  toastClientDeleted: string;
  toastInviteCopied: string;
  toastNotifSent: string;
  selectClientOptional: string;
  manualRenterOption: string;
  createPortalHint: string;
  unlinkedRentersTitle: string;
  unlinkedRentersDesc: string;
  createAccountBtn: string;
  clientStatTotal: string;
  clientStatActiveAccounts: string;
  clientStatUnlinked: string;
  sendNotifTitle: string;
  notifToLabel: string;
  notifGearOptional: string;
  notifTitleLabel: string;
  notifTitlePlaceholder: string;
  notifBodyLabel: string;
  notifBodyPlaceholder: string;
  notifKindLabel: string;
  notifKindReminder: string;
  notifKindMessage: string;
  notifKindOverdue: string;
  notifKindCheckout: string;
  notifKindReturned: string;
  notifPrefillTime: string;
  notifSendBtn: string;
  clientPortalTitle: string;
  clientWelcomePrefix: string;
  clientTabRentals: string;
  clientTabNotifications: string;
  clientTabHistory: string;
  clientNoRentals: string;
  clientNoRentalsDesc: string;
  clientNoNotifs: string;
  clientNoNotifsDesc: string;
  clientEnableAlerts: string;
  clientAlertsEnabled: string;
  clientAlertsBlocked: string;
  clientMarkRead: string;
  clientMarkAllRead: string;
  clientPreviewBanner: string;
  clientBackToAdmin: string;
  clientSignOut: string;
  clientTimeRemaining: string;
  clientElapsedLabel: string;
  clientStatActive: string;
  clientStatDueSoon: string;
  clientStatDaily: string;
  clientStatPast: string;
  clientIncludedNotes: string;
  clientUnreadLabel: string;
  clientDueDateLabel: string;
  clientRentedDateLabel: string;
  clientPaymentLabel: string;
  cmdAddClient: string;
  toastNeedClientAccount: string;
  clientPortalReadyHint: string;
  allItemsGeneral: string;
}

export const I18N: Record<LangCode, TranslationDict> = {
  en: {
    library: 'Library',
    navAllGear: 'All Gear',
    navActiveRentals: 'Active Rentals',
    navHistory: 'Rental History',
    categories: 'Categories',
    allCategories: 'All Categories',
    exportBtn: 'Export',
    importBtn: 'Import',
    clearAllTitle: 'Delete all gear items',
    lockAppTitle: 'Lock StudioVault',
    shortcutsTitleAttr: 'Keyboard Shortcuts',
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
    copySummary: 'Copy Summary',
    catMap: {
      Cameras: 'Cameras',
      Lighting: 'Lighting',
      Lenses: 'Lenses',
      Audio: 'Audio',
      'Grip & Stands': 'Grip & Stands',
      'Monitors & Wireless': 'Monitors & Wireless',
      'Power & Batteries': 'Power & Batteries',
      Accessories: 'Accessories',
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
    confirmDelete: 'Delete this gear item from your inventory?',
    confirmDeleteTitle: 'Delete Gear Item',
    confirmSamples: 'Append 6 sample studio gear items to your current inventory?',
    confirmSamplesTitle: 'Load Sample Gear',
    confirmSamplesBtn: 'Load Samples',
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
    confirmClearAllTitle: 'Clear All Gear',
    confirmClearAllBtn: 'Delete All',
    toastCleared: 'All gear deleted',
    toastSyncError: 'Database sync error — saved locally',
    clearFilters: 'Clear Filters',
    navClients: 'Clients',
    clientsSubtitle: 'Portal accounts & reminders',
    authModeAdmin: 'Admin',
    authModeClient: 'Client Portal',
    authClientSubtitle: 'Sign in to view your rented gear & return reminders',
    authClientSignInBtn: 'Open My Rentals',
    authClientInvalid: 'Invalid username, password, or disabled account',
    addClientBtn: 'Add Client',
    editClientTitle: 'Edit Client Account',
    addClientTitle: 'Create Client Account',
    clientNameLabel: 'Client Full Name *',
    clientNamePlaceholder: 'e.g. Alex Rivera',
    clientCompanyLabel: 'Company / Production',
    clientCompanyPlaceholder: 'e.g. Neon Films',
    clientUsernameLabel: 'Portal Username *',
    clientPasswordLabel: 'Access Code / Password',
    clientPasswordHint: 'Leave blank to keep current password',
    clientGenerateCode: 'Generate',
    clientAccessCodeLabel: 'Access Code',
    clientActiveLabel: 'Portal access enabled',
    clientActiveStatus: 'Active',
    clientDisabledStatus: 'Disabled',
    clientEmailLabel: 'Email',
    clientPhoneLabel: 'Phone',
    clientNotesLabel: 'Internal Notes',
    saveClientBtn: 'Save Client',
    previewPortalBtn: 'Preview',
    copyInviteBtn: 'Copy Link',
    sendReminderBtn: 'Send Reminder',
    sendMessageBtn: 'Message',
    noClientsTitle: 'No client accounts yet',
    noClientsDesc: 'Create a portal account so clients can track their rented gear and receive return reminders.',
    clientCountActive: 'active',
    clientHistoryCount: 'past',
    confirmDeleteClientTitle: 'Delete Client Account',
    confirmDeleteClient: 'Delete this client portal account and its notifications?',
    toastClientAdded: 'Client account created',
    toastClientSaved: 'Client account updated',
    toastClientDeleted: 'Client account deleted',
    toastInviteCopied: 'Client portal link copied',
    toastNotifSent: 'Notification sent to',
    selectClientOptional: 'Client Account (Optional)',
    manualRenterOption: 'Manual entry / no portal account',
    createPortalHint: 'Selecting a client links this checkout to their portal & sends an automatic reminder.',
    unlinkedRentersTitle: 'Active renters without a portal account',
    unlinkedRentersDesc: 'Create an account so they can track return deadlines and receive reminders.',
    createAccountBtn: 'Create Account',
    clientStatTotal: 'Total Clients',
    clientStatActiveAccounts: 'Active Accounts',
    clientStatUnlinked: 'Unlinked Renters',
    sendNotifTitle: 'Send Notification',
    notifToLabel: 'Recipient',
    notifGearOptional: 'Related Gear (Optional)',
    notifTitleLabel: 'Title *',
    notifTitlePlaceholder: 'e.g. Return reminder for Sony FX6',
    notifBodyLabel: 'Message *',
    notifBodyPlaceholder: 'Let the client know how much time is left or pickup/return details...',
    notifKindLabel: 'Type',
    notifKindReminder: 'Reminder',
    notifKindMessage: 'Message',
    notifKindOverdue: 'Overdue Notice',
    notifKindCheckout: 'Checked Out',
    notifKindReturned: 'Returned',
    notifPrefillTime: 'Insert time left',
    notifSendBtn: 'Send Notification',
    clientPortalTitle: 'Client Portal',
    clientWelcomePrefix: 'Welcome,',
    clientTabRentals: 'My Rentals',
    clientTabNotifications: 'Notifications',
    clientTabHistory: 'Past History',
    clientNoRentals: 'No active rentals right now',
    clientNoRentalsDesc: 'When the studio checks equipment out to you, it will appear here with your return countdown.',
    clientNoNotifs: 'You are all caught up',
    clientNoNotifsDesc: 'Time-left reminders and messages from the studio will show up here.',
    clientEnableAlerts: 'Enable Browser Alerts',
    clientAlertsEnabled: 'Alerts Enabled',
    clientAlertsBlocked: 'Alerts Blocked in Browser',
    clientMarkRead: 'Mark read',
    clientMarkAllRead: 'Mark all read',
    clientPreviewBanner: 'Previewing Client Portal as Admin',
    clientBackToAdmin: 'Back to Admin',
    clientSignOut: 'Sign Out',
    clientTimeRemaining: 'Time remaining',
    clientElapsedLabel: 'elapsed',
    clientStatActive: 'Active Rentals',
    clientStatDueSoon: 'Due Soon / Overdue',
    clientStatDaily: 'Daily Total',
    clientStatPast: 'Past Rentals',
    clientIncludedNotes: 'Included & Notes',
    clientUnreadLabel: 'unread',
    clientDueDateLabel: 'Return Date',
    clientRentedDateLabel: 'Rented Date',
    clientPaymentLabel: 'Payment',
    cmdAddClient: 'Create Client Portal Account',
    toastNeedClientAccount: 'Create a client account first to send reminders',
    clientPortalReadyHint: 'Share the portal link and access code with your client.',
    allItemsGeneral: 'General / All items',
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
    clearAllTitle: 'Supprimer tout le matériel',
    lockAppTitle: 'Verrouiller StudioVault',
    shortcutsTitleAttr: 'Raccourcis clavier',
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
    copySummary: 'Copier le résumé',
    catMap: {
      Cameras: 'Caméras',
      Lighting: 'Éclairage',
      Lenses: 'Objectifs',
      Audio: 'Audio',
      'Grip & Stands': 'Machinerie & Pieds',
      'Monitors & Wireless': 'Moniteurs & HF',
      'Power & Batteries': 'Batteries & Alim',
      Accessories: 'Accessoires',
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
    confirmDelete: 'Supprimer cet article de votre inventaire ?',
    confirmDeleteTitle: 'Supprimer l’article',
    confirmSamples: 'Ajouter les 6 articles d’exemple à votre inventaire ?',
    confirmSamplesTitle: 'Charger des exemples',
    confirmSamplesBtn: 'Charger',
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
    confirmClearAllTitle: 'Tout supprimer',
    confirmClearAllBtn: 'Tout supprimer',
    toastCleared: 'Tout le matériel a été supprimé',
    toastSyncError: 'Erreur de synchronisation — sauvegardé localement',
    clearFilters: 'Effacer les filtres',
    navClients: 'Clients',
    clientsSubtitle: 'Comptes portail & rappels',
    authModeAdmin: 'Admin',
    authModeClient: 'Portail Client',
    authClientSubtitle: 'Connectez-vous pour voir vos locations et rappels de retour',
    authClientSignInBtn: 'Voir mes locations',
    authClientInvalid: 'Identifiant, mot de passe invalide ou compte désactivé',
    addClientBtn: 'Ajouter client',
    editClientTitle: 'Modifier le compte client',
    addClientTitle: 'Créer un compte client',
    clientNameLabel: 'Nom complet du client *',
    clientNamePlaceholder: 'ex. Alex Rivera',
    clientCompanyLabel: 'Société / Production',
    clientCompanyPlaceholder: 'ex. Neon Films',
    clientUsernameLabel: 'Identifiant portail *',
    clientPasswordLabel: 'Code d’accès / Mot de passe',
    clientPasswordHint: 'Laisser vide pour conserver le mot de passe actuel',
    clientGenerateCode: 'Générer',
    clientAccessCodeLabel: 'Code d’accès',
    clientActiveLabel: 'Accès au portail activé',
    clientActiveStatus: 'Actif',
    clientDisabledStatus: 'Désactivé',
    clientEmailLabel: 'Email',
    clientPhoneLabel: 'Téléphone',
    clientNotesLabel: 'Notes internes',
    saveClientBtn: 'Enregistrer',
    previewPortalBtn: 'Aperçu',
    copyInviteBtn: 'Copier le lien',
    sendReminderBtn: 'Rappeler',
    sendMessageBtn: 'Message',
    noClientsTitle: 'Aucun compte client',
    noClientsDesc: 'Créez un compte portail pour permettre à vos clients de suivre leurs locations et recevoir des rappels.',
    clientCountActive: 'actifs',
    clientHistoryCount: 'passés',
    confirmDeleteClientTitle: 'Supprimer le compte client',
    confirmDeleteClient: 'Supprimer ce compte portail et ses notifications ?',
    toastClientAdded: 'Compte client créé',
    toastClientSaved: 'Compte client mis à jour',
    toastClientDeleted: 'Compte client supprimé',
    toastInviteCopied: 'Lien du portail copié',
    toastNotifSent: 'Notification envoyée à',
    selectClientOptional: 'Compte client (Optionnel)',
    manualRenterOption: 'Saisie manuelle / sans compte',
    createPortalHint: 'Sélectionner un client associe cette location à son portail et envoie un rappel.',
    unlinkedRentersTitle: 'Locataires actifs sans compte portail',
    unlinkedRentersDesc: 'Créez un compte pour qu’ils puissent suivre les échéances et recevoir des rappels.',
    createAccountBtn: 'Créer compte',
    clientStatTotal: 'Total clients',
    clientStatActiveAccounts: 'Comptes actifs',
    clientStatUnlinked: 'Non liés',
    sendNotifTitle: 'Envoyer une notification',
    notifToLabel: 'Destinataire',
    notifGearOptional: 'Matériel concerné (Optionnel)',
    notifTitleLabel: 'Titre *',
    notifTitlePlaceholder: 'ex. Rappel de retour Sony FX6',
    notifBodyLabel: 'Message *',
    notifBodyPlaceholder: 'Indiquez le temps restant ou les détails de retour...',
    notifKindLabel: 'Type',
    notifKindReminder: 'Rappel',
    notifKindMessage: 'Message',
    notifKindOverdue: 'Retard',
    notifKindCheckout: 'Location',
    notifKindReturned: 'Rendu',
    notifPrefillTime: 'Insérer temps restant',
    notifSendBtn: 'Envoyer',
    clientPortalTitle: 'Portail Client',
    clientWelcomePrefix: 'Bonjour,',
    clientTabRentals: 'Mes locations',
    clientTabNotifications: 'Notifications',
    clientTabHistory: 'Historique',
    clientNoRentals: 'Aucune location en cours',
    clientNoRentalsDesc: 'Dès que le studio vous loue du matériel, il apparaîtra ici avec son compte à rebours.',
    clientNoNotifs: 'Tout est à jour',
    clientNoNotifsDesc: 'Les rappels d’échéance et messages du studio s’afficheront ici.',
    clientEnableAlerts: 'Activer les alertes',
    clientAlertsEnabled: 'Alertes activées',
    clientAlertsBlocked: 'Alertes bloquées',
    clientMarkRead: 'Marquer lu',
    clientMarkAllRead: 'Tout marquer lu',
    clientPreviewBanner: 'Aperçu du portail client (Admin)',
    clientBackToAdmin: 'Retour Admin',
    clientSignOut: 'Déconnexion',
    clientTimeRemaining: 'Temps restant',
    clientElapsedLabel: 'écoulé',
    clientStatActive: 'Locations actives',
    clientStatDueSoon: 'Bientôt / Retard',
    clientStatDaily: 'Total / jour',
    clientStatPast: 'Locations passées',
    clientIncludedNotes: 'Inclus & Notes',
    clientUnreadLabel: 'non lues',
    clientDueDateLabel: 'Date de retour',
    clientRentedDateLabel: 'Date de location',
    clientPaymentLabel: 'Paiement',
    cmdAddClient: 'Créer un compte client',
    toastNeedClientAccount: 'Créez d’abord un compte client pour envoyer un rappel',
    clientPortalReadyHint: 'Partagez le lien du portail et le code d’accès avec votre client.',
    allItemsGeneral: 'Général / Tous les articles',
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
    clearAllTitle: 'حذف جميع المعدات',
    lockAppTitle: 'قفل StudioVault',
    shortcutsTitleAttr: 'اختصارات لوحة المفاتيح',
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
    copySummary: 'نسخ الملخص',
    catMap: {
      Cameras: 'كاميرات',
      Lighting: 'إضاءة',
      Lenses: 'عدسات',
      Audio: 'صوتيات',
      'Grip & Stands': 'حوامل ومعدات تثبيت',
      'Monitors & Wireless': 'شاشات ونقل لاسلكي',
      'Power & Batteries': 'بطاريات وطاقة',
      Accessories: 'إكسسوارات',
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
    confirmDelete: 'هل تريد حذف هذه المعدة من المخزون؟',
    confirmDeleteTitle: 'حذف المعدة',
    confirmSamples: 'إضافة 6 معدات استوديو تجريبية؟',
    confirmSamplesTitle: 'تحميل أمثلة',
    confirmSamplesBtn: 'تحميل',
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
    confirmClearAllTitle: 'حذف الكل',
    confirmClearAllBtn: 'حذف الكل',
    toastCleared: 'تم حذف جميع المعدات',
    toastSyncError: 'خطأ في مزامنة قاعدة البيانات — تم الحفظ محلياً',
    clearFilters: 'مسح الفلاتر',
    navClients: 'العملاء',
    clientsSubtitle: 'حسابات البوابة والتنبيهات',
    authModeAdmin: 'المسؤول',
    authModeClient: 'بوابة العميل',
    authClientSubtitle: 'سجّل الدخول لعرض معداتك المؤجرة وتنبيهات الوقت المتبقي',
    authClientSignInBtn: 'عرض إيجاراتي',
    authClientInvalid: 'اسم المستخدم أو كلمة المرور غير صحيحة أو الحساب معطل',
    addClientBtn: 'إضافة عميل',
    editClientTitle: 'تعديل حساب العميل',
    addClientTitle: 'إنشاء حساب عميل',
    clientNameLabel: 'الاسم الكامل للعميل *',
    clientNamePlaceholder: 'مثال: أحمد علي',
    clientCompanyLabel: 'الشركة / جهة الإنتاج',
    clientCompanyPlaceholder: 'مثال: استوديو نيون',
    clientUsernameLabel: 'اسم مستخدم البوابة *',
    clientPasswordLabel: 'رمز الدخول / كلمة المرور',
    clientPasswordHint: 'اتركه فارغاً للاحتفاظ بكلمة المرور الحالية',
    clientGenerateCode: 'توليد',
    clientAccessCodeLabel: 'رمز الدخول',
    clientActiveLabel: 'تفعيل الدخول للبوابة',
    clientActiveStatus: 'نشط',
    clientDisabledStatus: 'معطل',
    clientEmailLabel: 'البريد الإلكتروني',
    clientPhoneLabel: 'الهاتف',
    clientNotesLabel: 'ملاحظات داخلية',
    saveClientBtn: 'حفظ العميل',
    previewPortalBtn: 'معاينة',
    copyInviteBtn: 'نسخ الرابط',
    sendReminderBtn: 'تذكير',
    sendMessageBtn: 'رسالة',
    noClientsTitle: 'لا توجد حسابات عملاء بعد',
    noClientsDesc: 'أنشئ حساب بوابة ليتمكن العميل من متابعة معداته المؤجرة واستلام تنبيهات الإرجاع.',
    clientCountActive: 'نشط',
    clientHistoryCount: 'سابقة',
    confirmDeleteClientTitle: 'حذف حساب العميل',
    confirmDeleteClient: 'هل تريد حذف حساب بوابة العميل وجميع إشعاراته؟',
    toastClientAdded: 'تم إنشاء حساب العميل',
    toastClientSaved: 'تم تحديث حساب العميل',
    toastClientDeleted: 'تم حذف حساب العميل',
    toastInviteCopied: 'تم نسخ رابط بوابة العميل',
    toastNotifSent: 'تم إرسال الإشعار إلى',
    selectClientOptional: 'حساب العميل (اختياري)',
    manualRenterOption: 'إدخال يدوي / بدون حساب',
    createPortalHint: 'اختيار عميل يربط الإيجار ببوابته ويرسل له إشعاراً تلقائياً.',
    unlinkedRentersTitle: 'مستأجرون نشطون بدون حساب بوابة',
    unlinkedRentersDesc: 'أنشئ حساباً لهم لمتابعة المواعيد واستلام التنبيهات.',
    createAccountBtn: 'إنشاء حساب',
    clientStatTotal: 'إجمالي العملاء',
    clientStatActiveAccounts: 'حسابات نشطة',
    clientStatUnlinked: 'غير مرتبطين',
    sendNotifTitle: 'إرسال إشعار',
    notifToLabel: 'المستلم',
    notifGearOptional: 'المعدة المرتبطة (اختياري)',
    notifTitleLabel: 'العنوان *',
    notifTitlePlaceholder: 'مثال: تذكير بإرجاع Sony FX6',
    notifBodyLabel: 'الرسالة *',
    notifBodyPlaceholder: 'أبلغ العميل بالوقت المتبقي أو تفاصيل الإرجاع...',
    notifKindLabel: 'النوع',
    notifKindReminder: 'تذكير',
    notifKindMessage: 'رسالة',
    notifKindOverdue: 'تأخر',
    notifKindCheckout: 'تأجير',
    notifKindReturned: 'إرجاع',
    notifPrefillTime: 'إدراج الوقت المتبقي',
    notifSendBtn: 'إرسال الإشعار',
    clientPortalTitle: 'بوابة العميل',
    clientWelcomePrefix: 'مرحباً،',
    clientTabRentals: 'معداتي المؤجرة',
    clientTabNotifications: 'الإشعارات',
    clientTabHistory: 'السجل السابق',
    clientNoRentals: 'لا توجد إيجارات نشطة حالياً',
    clientNoRentalsDesc: 'عند تأجير أي معدة لك ستظهر هنا مع عداد الوقت المتبقي.',
    clientNoNotifs: 'لا توجد إشعارات جديدة',
    clientNoNotifsDesc: 'ستظهر هنا تنبيهات الوقت المتبقي ورسائل الاستوديو.',
    clientEnableAlerts: 'تفعيل تنبيهات المتصفح',
    clientAlertsEnabled: 'التنبيهات مفعلة',
    clientAlertsBlocked: 'التنبيهات محظورة',
    clientMarkRead: 'تمت القراءة',
    clientMarkAllRead: 'تحديد الكل كمقروء',
    clientPreviewBanner: 'معاينة بوابة العميل كمسؤول',
    clientBackToAdmin: 'العودة للمسؤول',
    clientSignOut: 'تسجيل الخروج',
    clientTimeRemaining: 'الوقت المتبقي',
    clientElapsedLabel: 'منقضي',
    clientStatActive: 'إيجارات نشطة',
    clientStatDueSoon: 'قريباً / متأخر',
    clientStatDaily: 'الإجمالي اليومي',
    clientStatPast: 'إيجارات سابقة',
    clientIncludedNotes: 'الملحقات والملاحظات',
    clientUnreadLabel: 'غير مقروء',
    clientDueDateLabel: 'تاريخ الإرجاع',
    clientRentedDateLabel: 'تاريخ الاستلام',
    clientPaymentLabel: 'الدفع',
    cmdAddClient: 'إنشاء حساب بوابة عميل',
    toastNeedClientAccount: 'أنشئ حساب عميل أولاً لإرسال التذكيرات',
    clientPortalReadyHint: 'شارك رابط البوابة ورمز الدخول مع العميل.',
    allItemsGeneral: 'عام / جميع المعدات',
  },
};

export function translate(lang: LangCode, key: Exclude<keyof TranslationDict, 'catMap'>): string {
  return I18N[lang]?.[key] ?? I18N.en[key] ?? key;
}

export function translateCategory(lang: LangCode, cat: string): string {
  return I18N[lang]?.catMap?.[cat] ?? cat;
}

export function translateCondition(lang: LangCode, cond: string): string {
  const dict = I18N[lang] ?? I18N.en;
  const map: Record<string, string> = {
    Excellent: dict.condExcellent,
    Good: dict.condGood,
    Fair: dict.condFair,
    'Needs Repair': dict.condRepair,
  };
  return map[cond] || cond;
}

export function translatePayment(lang: LangCode, pay: string): string {
  const dict = I18N[lang] ?? I18N.en;
  const map: Record<string, string> = {
    Unpaid: dict.payUnpaid,
    'Deposit Paid': dict.payDeposit,
    'Paid in Full': dict.payFull,
  };
  return map[pay] || pay;
}

export function translateStatus(lang: LangCode, status: EffectiveGearStatus): string {
  const dict = I18N[lang] ?? I18N.en;
  const map: Record<EffectiveGearStatus, string> = {
    available: dict.statusAvailable,
    rented: dict.statusRented,
    overdue: dict.statusOverdue,
    maintenance: dict.statusMaintenance,
  };
  return map[status] || status;
}
