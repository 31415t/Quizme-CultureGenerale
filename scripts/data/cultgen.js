const cultgen = [
  {
    question: "Qui est l’auteur de *Les Misérables* ?",
    options: ["Victor Hugo", "Émile Zola", "Honoré de Balzac", "Molière"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Hamlet* ?",
    options: ["Charles Dickens", "William Shakespeare", "George Orwell", "John Milton"],
    answer: 1
  },
  {
    question: "Qui a écrit *Le Discours de la méthode* ?",
    options: ["Kant", "Descartes", "Rousseau", "Voltaire"],
    answer: 1
  },
  {
    question: "Qui est considéré comme le père de la philosophie occidentale ?",
    options: ["Platon", "Aristote", "Socrate", "Epicure"],
    answer: 2
  },
  {
    question: "Qui a peint *La Joconde* ?",
    options: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"],
    answer: 2
  },
  {
    question: "Qui a peint *Guernica* ?",
    options: ["Salvador Dalí", "Pablo Picasso", "Joan Miró", "Diego Rivera"],
    answer: 1
  },
  {
    question: "Qui a composé la 9e Symphonie ?",
    options: ["Mozart", "Beethoven", "Bach", "Chopin"],
    answer: 1
  },
  {
    question: "Qui est l’auteur de *L’Odyssée* ?",
    options: ["Homère", "Virgile", "Sophocle", "Euripide"],
    answer: 0
  },
  {
    question: "Quel savant a découvert la loi de la gravitation universelle ?",
    options: ["Galilée", "Newton", "Einstein", "Kepler"],
    answer: 1
  },
  {
    question: "Qui a proposé la théorie de la relativité ?",
    options: ["Einstein", "Newton", "Planck", "Bohr"],
    answer: 0
  },
  {
    question: "Qui a découvert la structure de l’ADN ?",
    options: ["Watson et Crick", "Pasteur", "Mendel", "Curie"],
    answer: 0
  },
  {
    question: "Qui a inventé l’imprimerie moderne ?",
    options: ["Gutenberg", "Galilée", "Descartes", "Voltaire"],
    answer: 0
  },
  {
    question: "Qui a inventé l’ampoule électrique ?",
    options: ["Edison", "Tesla", "Franklin", "Marconi"],
    answer: 0
  },
  {
    question: "Qui a inventé l’avion ?",
    options: ["Wright Brothers", "Edison", "Tesla", "Marconi"],
    answer: 0
  },
  {
    question: "Quelle organisation internationale a son siège à New York ?",
    options: ["ONU", "UNESCO", "OMS", "FMI"],
    answer: 0
  },
  {
    question: "Quelle organisation internationale a son siège à Genève ?",
    options: ["ONU", "OMS", "UNESCO", "FMI"],
    answer: 1
  },
  {
    question: "Quelle organisation internationale a son siège à Paris ?",
    options: ["ONU", "UNESCO", "OMS", "FMI"],
    answer: 1
  },
  {
    question: "Quel est le plus grand musée du monde ?",
    options: ["Le Prado", "Le Louvre", "Le British Museum", "Le MET"],
    answer: 1
  },
  {
    question: "Quel est le plus grand océan du monde ?",
    options: ["Atlantique", "Pacifique", "Indien", "Arctique"],
    answer: 1
  },
  {
    question: "Quel est le plus grand désert du monde ?",
    options: ["Sahara", "Gobi", "Antarctique", "Kalahari"],
    answer: 2
  },
  {
    question: "Quel pays a remporté la première Coupe du monde de football en 1930 ?",
    options: ["Brésil", "Argentine", "Uruguay", "Italie"],
    answer: 2
  },
  {
    question: "Quel pays a remporté la Coupe du monde de football en 1998 ?",
    options: ["Brésil", "France", "Allemagne", "Italie"],
    answer: 1
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 2008 ?",
    options: ["Grèce", "Chine", "États-Unis", "Japon"],
    answer: 1
  },
  {
    question: "Quel réalisateur a tourné *Jurassic Park* ?",
    options: ["George Lucas", "Steven Spielberg", "James Cameron", "Ridley Scott"],
    answer: 1
  },
  {
    question: "Quel film a remporté l’Oscar du meilleur film en 1998 (*Titanic*) ?",
    options: ["Titanic", "Gladiator", "Braveheart", "Forrest Gump"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Le Contrat social* ?",
    options: ["Voltaire", "Rousseau", "Montesquieu", "Diderot"],
    answer: 1
  },
  {
    question: "Qui est l’auteur de *La République* ?",
    options: ["Platon", "Aristote", "Socrate", "Cicéron"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Critique de la raison pure* ?",
    options: ["Hegel", "Kant", "Nietzsche", "Descartes"],
    answer: 1
  },
  {
    question: "Qui est l’auteur de *Ainsi parlait Zarathoustra* ?",
    options: ["Nietzsche", "Hegel", "Kant", "Schopenhauer"],
    answer: 0
  },
  {
    question: "Qui a peint *La Nuit étoilée* ?",
    options: ["Van Gogh", "Monet", "Manet", "Cézanne"],
    answer: 0
  },
  {
    question: "Qui a peint *La Cène* ?",
    options: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"],
    answer: 2
  },
  {
    question: "Qui a sculpté *Le Penseur* ?",
    options: ["Rodin", "Michel-Ange", "Donatello", "Bernini"],
    answer: 0
  },
  {
    question: "Qui a découvert la pénicilline ?",
    options: ["Pasteur", "Fleming", "Curie", "Lavoisier"],
    answer: 1
  },
  {
    question: "Qui a découvert la radioactivité ?",
    options: ["Einstein", "Marie Curie", "Becquerel", "Rutherford"],
    answer: 2
  },
  {
    question: "Qui a inventé le téléphone ?",
    options: ["Edison", "Bell", "Tesla", "Marconi"],
    answer: 1
  },
  {
    question: "Qui a inventé la radio ?",
    options: ["Edison", "Tesla", "Marconi", "Bell"],
    answer: 2
  },
  {
    question: "Quelle organisation internationale a son siège à Washington ?",
    options: ["ONU", "FMI", "UNESCO", "OMS"],
    answer: 1
  },
  {
    question: "Quelle organisation internationale a son siège à Bruxelles ?",
    options: ["Union européenne", "OTAN", "FMI", "ONU"],
    answer: 1
  },
  {
    question: "Quel pays accueille le Festival de Cannes ?",
    options: ["Italie", "France", "Espagne", "Suisse"],
    answer: 1
  },
  {
    question: "Quel réalisateur a tourné *Inception* ?",
    options: ["Spielberg", "Nolan", "Cameron", "Scorsese"],
    answer: 1
  },
  {
    question: "Quel film a remporté l’Oscar du meilleur film en 1994 (*Forrest Gump*) ?",
    options: ["Titanic", "Forrest Gump", "Braveheart", "Gladiator"],
    answer: 1
  },
  {
    question: "Quel compositeur est surnommé le 'roi du reggae' ?",
    options: ["Peter Tosh", "Jimmy Cliff", "Bob Marley", "Burning Spear"],
    answer: 2
  },
  {
    question: "Quel musicien est surnommé le 'roi du jazz' ?",
    options: ["Louis Armstrong", "Miles Davis", "Duke Ellington", "Charlie Parker"],
    answer: 0
  },
  {
    question: "Quel musicien est surnommé le 'roi du rock and roll' ?",
    options: ["Elvis Presley", "Chuck Berry", "Little Richard", "Buddy Holly"],
    answer: 0
  },
  {
    question: "Quel pays a remporté la Coupe du monde de football en 2014 ?",
    options: ["Brésil", "Allemagne", "Espagne", "Argentine"],
    answer: 1
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 2016 ?",
    options: ["Chine", "Brésil", "Japon", "Grèce"],
    answer: 1
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 2021 ?",
    options: ["Chine", "Japon", "États-Unis", "France"],
    answer: 1
  },
  {
    question: "Quel écrivain a reçu le prix Nobel de littérature en 1957 ?",
    options: ["Jean-Paul Sartre", "Albert Camus", "André Gide", "Saint-Exupéry"],
    answer: 1
  },
  {
    question: "Quel écrivain a refusé le prix Nobel de littérature en 1964 ?",
    options: ["Albert Camus", "Jean-Paul Sartre", "André Gide", "Saint-Exupéry"],
    answer: 1
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de physique en 1921 ?",
    options: ["Einstein", "Planck", "Bohr", "Curie"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Don Quichotte* ?",
    options: ["Cervantès", "Lope de Vega", "Calderón", "Quevedo"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Germinal* ?",
    options: ["Balzac", "Zola", "Hugo", "Maupassant"],
    answer: 1
  },
  {
    question: "Qui est l’auteur de *L’Étranger* ?",
    options: ["Camus", "Sartre", "Malraux", "Gide"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Le Petit Prince* ?",
    options: ["Saint-Exupéry", "Prévert", "Cocteau", "Apollinaire"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *1984* ?",
    options: ["Orwell", "Huxley", "Bradbury", "Kafka"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *La Divine Comédie* ?",
    options: ["Dante", "Boccace", "Pétrarque", "Machiavel"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *L’Iliade* ?",
    options: ["Homère", "Virgile", "Sophocle", "Eschyle"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Le Prince* ?",
    options: ["Machiavel", "Hobbes", "Locke", "Rousseau"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Critique de la raison pratique* ?",
    options: ["Kant", "Hegel", "Descartes", "Nietzsche"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Le Capital* ?",
    options: ["Marx", "Engels", "Lénine", "Trotski"],
    answer: 0
  },
  {
    question: "Qui a peint *Les Nymphéas* ?",
    options: ["Monet", "Manet", "Renoir", "Degas"],
    answer: 0
  },
  {
    question: "Qui a peint *La Jeune Fille à la perle* ?",
    options: ["Rembrandt", "Vermeer", "Rubens", "Van Eyck"],
    answer: 1
  },
  {
    question: "Qui a peint *La Liberté guidant le peuple* ?",
    options: ["Delacroix", "Ingres", "David", "Courbet"],
    answer: 0
  },
  {
    question: "Qui a composé *La Flûte enchantée* ?",
    options: ["Mozart", "Beethoven", "Haydn", "Schubert"],
    answer: 0
  },
  {
    question: "Qui a composé *Le Lac des cygnes* ?",
    options: ["Tchaïkovski", "Chopin", "Liszt", "Rachmaninov"],
    answer: 0
  },
  {
    question: "Qui a composé *Boléro* ?",
    options: ["Debussy", "Ravel", "Bizet", "Saint-Saëns"],
    answer: 1
  },
  {
    question: "Quel pays a remporté la Coupe du monde de football en 2006 ?",
    options: ["France", "Italie", "Brésil", "Allemagne"],
    answer: 1
  },
  {
    question: "Quel pays a remporté la Coupe du monde de football en 2010 ?",
    options: ["Espagne", "Pays-Bas", "Allemagne", "Brésil"],
    answer: 0
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 2012 ?",
    options: ["Chine", "Royaume-Uni", "Brésil", "Grèce"],
    answer: 1
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 2004 ?",
    options: ["Grèce", "Chine", "États-Unis", "Australie"],
    answer: 0
  },
  {
    question: "Quel écrivain a reçu le prix Nobel de littérature en 1982 ?",
    options: ["Gabriel García Márquez", "Mario Vargas Llosa", "Octavio Paz", "Pablo Neruda"],
    answer: 0
  },
  {
    question: "Quel écrivain a reçu le prix Nobel de littérature en 1993 ?",
    options: ["Toni Morrison", "Alice Walker", "Maya Angelou", "Chinua Achebe"],
    answer: 0
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de physique en 1905 ?",
    options: ["Einstein", "Planck", "Röntgen", "Curie"],
    answer: 2
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de chimie en 1911 ?",
    options: ["Marie Curie", "Pierre Curie", "Rutherford", "Bohr"],
    answer: 0
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de médecine en 1923 pour l’insuline ?",
    options: ["Banting et Macleod", "Pasteur", "Fleming", "Watson et Crick"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *À la recherche du temps perdu* ?",
    options: ["Proust", "Zola", "Hugo", "Balzac"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Les Fleurs du mal* ?",
    options: ["Baudelaire", "Rimbaud", "Verlaine", "Mallarmé"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Le Rouge et le Noir* ?",
    options: ["Stendhal", "Balzac", "Zola", "Maupassant"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Crime et Châtiment* ?",
    options: ["Tolstoï", "Dostoïevski", "Tchekhov", "Pouchkine"],
    answer: 1
  },
  {
    question: "Qui est l’auteur de *Guerre et Paix* ?",
    options: ["Tolstoï", "Dostoïevski", "Tchekhov", "Pouchkine"],
    answer: 0
  },
  {
    question: "Qui est l’auteur de *Les Trois Mousquetaires* ?",
    options: ["Dumas", "Hugo", "Balzac", "Zola"],
    answer: 0
  },
  {
    question: "Qui a peint *La Création d’Adam* ?",
    options: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"],
    answer: 0
  },
  {
    question: "Qui a peint *Les Tournesols* ?",
    options: ["Van Gogh", "Monet", "Cézanne", "Manet"],
    answer: 0
  },
  {
    question: "Qui a peint *Le Radeau de la Méduse* ?",
    options: ["Géricault", "Delacroix", "Ingres", "David"],
    answer: 0
  },
  {
    question: "Qui a composé *La Traviata* ?",
    options: ["Verdi", "Puccini", "Rossini", "Mozart"],
    answer: 0
  },
  {
    question: "Qui a composé *Carmen* ?",
    options: ["Bizet", "Verdi", "Puccini", "Rossini"],
    answer: 0
  },
  {
    question: "Qui a composé *La Symphonie du Nouveau Monde* ?",
    options: ["Dvořák", "Brahms", "Beethoven", "Mahler"],
    answer: 0
  },
  {
    question: "Quel pays a remporté la Coupe du monde de football en 1990 ?",
    options: ["Allemagne", "Argentine", "Italie", "Brésil"],
    answer: 0
  },
  {
    question: "Quel pays a remporté la Coupe du monde de football en 1986 ?",
    options: ["Allemagne", "Argentine", "Italie", "Brésil"],
    answer: 1
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 1992 ?",
    options: ["Espagne", "États-Unis", "Grèce", "Australie"],
    answer: 0
  },
  {
    question: "Quel pays a accueilli les Jeux Olympiques de 2000 ?",
    options: ["Australie", "Chine", "États-Unis", "Grèce"],
    answer: 0
  },
  {
    question: "Quel écrivain a reçu le prix Nobel de littérature en 1954 ?",
    options: ["Hemingway", "Faulkner", "Steinbeck", "Frost"],
    answer: 0
  },
  {
    question: "Quel écrivain a reçu le prix Nobel de littérature en 1994 ?",
    options: ["Kenzaburō Ōe", "Haruki Murakami", "Mo Yan", "Kazuo Ishiguro"],
    answer: 0
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de physique en 1903 ?",
    options: ["Pierre Curie", "Marie Curie", "Henri Becquerel", "Tous les trois"],
    answer: 3
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de chimie en 1954 ?",
    options: ["Linus Pauling", "Watson", "Crick", "Feynman"],
    answer: 0
  },
  {
    question: "Quel scientifique a reçu le prix Nobel de médecine en 1921 pour l’insuline ?",
    options: ["Banting et Macleod", "Pasteur", "Fleming", "Watson et Crick"],
    answer: 0
  },
  {
    question: "Quelle organisation internationale a son siège à Nairobi ?",
    options: ["ONU-Habitat", "OMS", "UNESCO", "FMI"],
    answer: 0
  },
  {
    question: "Quelle organisation internationale a son siège à Rome ?",
    options: ["FAO", "UNESCO", "OMS", "FMI"],
    answer: 0
  },
  {
    question: "Quel réalisateur a tourné *Avatar* ?",
    options: ["James Cameron", "Steven Spielberg", "Ridley Scott", "Peter Jackson"],
    answer: 0
  },
  {
    question: "Quel film a remporté l’Oscar du meilleur film en 2001 (*Gladiator*) ?",
    options: ["Gladiator", "Titanic", "Braveheart", "Le Seigneur des Anneaux"],
    answer: 0
  }
];
