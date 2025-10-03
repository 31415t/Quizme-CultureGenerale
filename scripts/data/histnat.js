// histNat.js — Histoire nationale d’Haïti (QCM)
const histnat = [
  {
    question: "Quelle est la date officielle de l’indépendance d’Haïti ?",
    options: ["4 juillet 1776", "1er janvier 1804", "18 novembre 1803", "27 février 1844"],
    answer: 1
  },
  {
    question: "Quelle bataille décisive a eu lieu le 18 novembre 1803 ?",
    options: ["Crête-à-Pierrot", "Vertières", "Savane à la Croix", "Ravine-à-Couleuvres"],
    answer: 1
  },
  {
    question: "Qui a proclamé l’indépendance d’Haïti aux Gonaïves ?",
    options: ["Henri Christophe", "Jean-Jacques Dessalines", "Alexandre Pétion", "Toussaint Louverture"],
    answer: 1
  },
  {
    question: "Qui est l’auteur du texte de l’Acte de l’Indépendance ?",
    options: ["Louis Boisrond-Tonnerre", "Jean-Jacques Dessalines", "Toussaint Louverture", "Alexandre Pétion"],
    answer: 0
  },
  {
    question: "Quelle héroïne est associée à la création du drapeau haïtien ?",
    options: ["Sanité Bélair", "Catherine Flon", "Marie-Louise Coidavid", "Marie-Claire Heureuse"],
    answer: 1
  },
  {
    question: "Quel roi haïtien a construit la Citadelle Laferrière ?",
    options: ["Henri Christophe", "Faustin Soulouque", "Jean-Pierre Boyer", "Geffrard"],
    answer: 0
  },
  {
    question: "Quel président a unifié l’île en 1822 ?",
    options: ["Henri Christophe", "Jean-Pierre Boyer", "Alexandre Pétion", "Faustin Soulouque"],
    answer: 1
  },
  {
    question: "Qui était l’épouse de Dessalines ?",
    options: ["Catherine Flon", "Sanité Bélair", "Marie-Claire Heureuse Félicité", "Marie-Louise Coidavid"],
    answer: 2
  },
  {
    question: "Quel chef caco fut tué par les Marines américains en 1919 ?",
    options: ["Charlemagne Péralte", "Benoît Batraville", "Nord Alexis", "Vilbrun Guillaume Sam"],
    answer: 0
  },
  {
    question: "Quelle est la devise nationale d’Haïti ?",
    options: ["Liberté, Égalité, Fraternité", "L’union fait la force", "Dieu et mon droit", "E Pluribus Unum"],
    answer: 1
  },
  {
    question: "Quel président haïtien a instauré la dynastie des Duvalier ?",
    options: ["François Duvalier", "Jean-Claude Duvalier", "Paul Magloire", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président a signé la Constitution de 1987 ?",
    options: ["Henri Namphy", "Jean-Claude Duvalier", "René Préval", "Aristide"],
    answer: 0
  },
  {
    question: "Quel général est surnommé Capois-La-Mort ?",
    options: ["Henri Christophe", "François Capois", "Charlemagne Péralte", "Jean-Jacques Dessalines"],
    answer: 1
  },
  {
    question: "Quelle ville est associée à la proclamation de l’indépendance ?",
    options: ["Cap-Haïtien", "Gonaïves", "Port-au-Prince", "Jacmel"],
    answer: 1
  },
  {
    question: "Quelle année marque la chute de Jean-Claude Duvalier ?",
    options: ["7 février 1986", "29 février 2004", "12 janvier 2010", "14 août 2003"],
    answer: 0
  },
  {
    question: "Quel président haïtien a soutenu Simón Bolívar ?",
    options: ["Henri Christophe", "Jean-Jacques Dessalines", "Alexandre Pétion", "François Capois"],
    answer: 2
  },
  {
    question: "Quel président haïtien est élu en 1990 ?",
    options: ["Jean-Bertrand Aristide", "Jean-Claude Duvalier", "Leslie Manigat", "René Préval"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1957 à 1971 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "Paul Magloire", "Leslie Manigat"],
    answer: 1
  },
  {
    question: "Quel président haïtien a gouverné de 1971 à 1986 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "Paul Magloire", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été assassiné en 1915, précipitant l’occupation américaine ?",
    options: ["Vilbrun Guillaume Sam", "Cincinnatus Leconte", "Michel Oreste", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Qui a cousu le premier drapeau haïtien en 1803 ?",
    options: ["Sanité Bélair", "Catherine Flon", "Marie-Louise Coidavid", "Marie-Claire Heureuse"],
    answer: 1
  },
  {
    question: "Quel président haïtien a soutenu Simón Bolívar dans sa lutte pour l’indépendance ?",
    options: ["Jean-Pierre Boyer", "Henri Christophe", "Alexandre Pétion", "Faustin Soulouque"],
    answer: 2
  },
  {
    question: "Quel chef militaire haïtien est surnommé Capois-La-Mort ?",
    options: ["François Capois", "Jean-Jacques Dessalines", "Henri Christophe", "Charlemagne Péralte"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été assassiné en 1915, précipitant l’occupation américaine ?",
    options: ["Vilbrun Guillaume Sam", "Cincinnatus Leconte", "Michel Oreste", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quelle est la capitale du département de l’Artibonite ?",
    options: ["Gonaïves", "Saint-Marc", "Port-de-Paix", "Hinche"],
    answer: 0
  },
  {
    question: "Quel est le nom de l’hymne national haïtien ?",
    options: ["Haïti chérie", "La Dessalinienne", "La Marseillaise", "L’union fait la force"],
    answer: 1
  },
  {
    question: "Quel président haïtien a instauré le Code Rural en 1826 ?",
    options: ["Jean-Pierre Boyer", "Geffrard", "Salomon", "Soulouque"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu démocratiquement en 1990 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Leslie Manigat", "Michel Martelly"],
    answer: 0
  },
  {
    question: "Quelle bataille de 1802 a opposé Dessalines aux troupes de Leclerc ?",
    options: ["Vertières", "Crête-à-Pierrot", "Savane à la Croix", "Ravine-à-Couleuvres"],
    answer: 1
  },
  {
    question: "Quel président haïtien a gouverné de 1971 à 1986 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "Paul Magloire", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel monument historique est situé à Milot ?",
    options: ["Palais Sans-Souci", "Fort Jacques", "Môle Saint-Nicolas", "Fort Liberté"],
    answer: 0
  },
  {
    question: "Quel président haïtien a proclamé l’Empire en 1849 ?",
    options: ["Faustin Soulouque", "Henri Christophe", "Jean-Pierre Boyer", "Geffrard"],
    answer: 0
  },
  {
    question: "Quel président haïtien a promulgué la Constitution de 1987 ?",
    options: ["Henri Namphy", "Jean-Claude Duvalier", "René Préval", "Aristide"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé le pays de 1946 à 1950 ?",
    options: ["Dumarais Estimé", "Paul Magloire", "Élie Lescot", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1950 à 1956 ?",
    options: ["Paul Magloire", "François Duvalier", "Jean-Claude Duvalier", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 2000 et investi en 2001 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Michel Martelly", "Jovenel Moïse"],
    answer: 0
  },
  {
    question: "Quel président haïtien était en fonction lors du séisme du 12 janvier 2010 ?",
    options: ["René Préval", "Michel Martelly", "Aristide", "Jovenel Moïse"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 2011 ?",
    options: ["Michel Martelly", "Jovenel Moïse", "René Préval", "Aristide"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 2017 ?",
    options: ["Jovenel Moïse", "Michel Martelly", "René Préval", "Aristide"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été assassiné en 2021 ?",
    options: ["Jovenel Moïse", "Michel Martelly", "René Préval", "Aristide"],
    answer: 0
  },
  {
    question: "Quel président haïtien a soutenu la rédaction de 'Gouverneurs de la Rosée' ?",
    options: ["Jacques Roumain", "Jean Price-Mars", "Anténor Firmin", "Louis Joseph Janvier"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été en fonction lors du massacre du Parsley en 1937 ?",
    options: ["Sténio Vincent", "Élie Lescot", "Dartiguenave", "Louis Borno"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1930 à 1941 ?",
    options: ["Sténio Vincent", "Élie Lescot", "Dartiguenave", "Louis Borno"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1941 à 1946 ?",
    options: ["Élie Lescot", "Sténio Vincent", "Dumarais Estimé", "Paul Magloire"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1896 à 1902 ?",
    options: ["Tirésias Simon Sam", "Florvil Hyppolite", "Nord Alexis", "Boisrond Canal"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1902 à 1908 ?",
    options: ["Nord Alexis", "Antoine Simon", "Cincinnatus Leconte", "Michel Oreste"],
    answer: 0
  },
  {
    question: "Quel président haïtien est mort dans l’explosion du Palais national en 1912 ?",
    options: ["Cincinnatus Leconte", "Michel Oreste", "Vilbrun Guillaume Sam", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1922 à 1930 ?",
    options: ["Louis Borno", "Sténio Vincent", "Élie Lescot", "Dartiguenave"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1915 à 1922 ?",
    options: ["Philippe Sudre Dartiguenave", "Louis Borno", "Sténio Vincent", "Élie Lescot"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1889 à 1896 ?",
    options: ["Florvil Hyppolite", "Tirésias Simon Sam", "Nord Alexis", "Boisrond Canal"],
    answer: 0
  },
  {
    question: "Quel événement marque officiellement l’indépendance d’Haïti ?",
    options: ["Congrès de l’Arcahaie", "Bataille de Vertières", "Proclamation aux Gonaïves", "Création du drapeau"],
    answer: 2
  },
  {
    question: "Qui fut le premier chef d’État d’Haïti après l’indépendance ?",
    options: ["Henri Christophe", "Jean-Jacques Dessalines", "Alexandre Pétion", "Toussaint Louverture"],
    answer: 1
  },
  {
    question: "Quel roi haïtien a construit le Palais Sans-Souci ?",
    options: ["Faustin Soulouque", "Henri Christophe", "Jean-Pierre Boyer", "Geffrard"],
    answer: 1
  },
  {
    question: "Quel président haïtien a dirigé l’unification de l’île en 1822 ?",
    options: ["Henri Christophe", "Jean-Pierre Boyer", "Alexandre Pétion", "Faustin Soulouque"],
    answer: 1
  },
  {
    question: "Quel chef militaire est surnommé Capois-La-Mort ?",
    options: ["François Capois", "Jean-Jacques Dessalines", "Charlemagne Péralte", "Henri Christophe"],
    answer: 0
  },
  {
    question: "Quel président haïtien a instauré le Code Rural en 1826 ?",
    options: ["Jean-Pierre Boyer", "Geffrard", "Salomon", "Soulouque"],
    answer: 0
  },
  {
    question: "Quel président haïtien a proclamé l’Empire en 1849 ?",
    options: ["Faustin Soulouque", "Henri Christophe", "Jean-Pierre Boyer", "Geffrard"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été renversé en 1986 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "René Préval", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 1990 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Michel Martelly", "Jovenel Moïse"],
    answer: 0
  },
  {
    question: "Quel président haïtien a servi deux mandats non consécutifs ?",
    options: ["Jean-Claude Duvalier", "René Préval", "Michel Martelly", "Aristide"],
    answer: 1
  },
  {
    question: "Quel président haïtien a été assassiné en 2021 ?",
    options: ["Michel Martelly", "René Préval", "Jovenel Moïse", "Claude Joseph"],
    answer: 2
  },
  {
    question: "Quel président haïtien a soutenu Simón Bolívar ?",
    options: ["Jean-Pierre Boyer", "Henri Christophe", "Alexandre Pétion", "Faustin Soulouque"],
    answer: 2
  },
  {
    question: "Quel président haïtien a dirigé de 1957 à 1971 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "Paul Magloire", "Leslie Manigat"],
    answer: 1
  },
  {
    question: "Quel président haïtien a dirigé de 1971 à 1986 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "Paul Magloire", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1946 à 1950 ?",
    options: ["Élie Lescot", "Paul Magloire", "Dumarais Estimé", "Sténio Vincent"],
    answer: 2
  },
  {
    question: "Quel président haïtien a dirigé de 1950 à 1956 ?",
    options: ["Paul Magloire", "François Duvalier", "Jean-Claude Duvalier", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1930 à 1941 ?",
    options: ["Sténio Vincent", "Élie Lescot", "Dartiguenave", "Louis Borno"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1941 à 1946 ?",
    options: ["Élie Lescot", "Sténio Vincent", "Dumarais Estimé", "Paul Magloire"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1922 à 1930 ?",
    options: ["Louis Borno", "Sténio Vincent", "Élie Lescot", "Dartiguenave"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1915 à 1922 ?",
    options: ["Philippe Dartiguenave", "Louis Borno", "Sténio Vincent", "Élie Lescot"],
    answer: 0
  },
  {
    question: "Quel président haïtien est mort dans l’explosion du Palais national en 1912 ?",
    options: ["Cincinnatus Leconte", "Michel Oreste", "Vilbrun Guillaume Sam", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été assassiné en 1915 ?",
    options: ["Vilbrun Guillaume Sam", "Cincinnatus Leconte", "Michel Oreste", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel chef caco fut tué par les Marines américains en 1919 ?",
    options: ["Charlemagne Péralte", "Benoît Batraville", "Nord Alexis", "Vilbrun Guillaume Sam"],
    answer: 0
  },
  {
    question: "Quel président haïtien a promulgué la Constitution de 1987 ?",
    options: ["Henri Namphy", "Jean-Claude Duvalier", "René Préval", "Aristide"],
    answer: 0
  },
  {
    question: "Quel est le nom de l’hymne national haïtien ?",
    options: ["Haïti chérie", "La Dessalinienne", "La Marseillaise", "L’union fait la force"],
    answer: 1
  },
  {
    question: "Quelle bataille de 1802 a marqué la résistance héroïque de Dessalines ?",
    options: ["Vertières", "Crête-à-Pierrot", "Savane à la Croix", "Ravine-à-Couleuvres"],
    answer: 1
  },
  {
    question: "Qui a rédigé l’Acte de l’Indépendance d’Haïti ?",
    options: ["Jean-Jacques Dessalines", "Louis Boisrond-Tonnerre", "Henri Christophe", "Alexandre Pétion"],
    answer: 1
  },
  {
    question: "Quel président haïtien a été élu en 2010 et investi en 2011 ?",
    options: ["Michel Martelly", "René Préval", "Jovenel Moïse", "Aristide"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 2006 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Michel Martelly", "Leslie Manigat"],
    answer: 1
  },
  {
    question: "Quel président haïtien a gouverné de 1889 à 1896 ?",
    options: ["Florvil Hyppolite", "Tirésias Simon Sam", "Nord Alexis", "Boisrond Canal"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1896 à 1902 ?",
    options: ["Tirésias Simon Sam", "Florvil Hyppolite", "Nord Alexis", "Boisrond Canal"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1902 à 1908 ?",
    options: ["Nord Alexis", "Antoine Simon", "Cincinnatus Leconte", "Michel Oreste"],
    answer: 0
  },
  {
    question: "Quel président haïtien a gouverné de 1908 à 1911 ?",
    options: ["Antoine Simon", "Nord Alexis", "Cincinnatus Leconte", "Vilbrun Guillaume Sam"],
    answer: 0
  },
  {
    question: "Quel président haïtien est mort dans l’explosion du Palais national en 1912 ?",
    options: ["Cincinnatus Leconte", "Michel Oreste", "Vilbrun Guillaume Sam", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été assassiné en 1915 ?",
    options: ["Vilbrun Guillaume Sam", "Cincinnatus Leconte", "Michel Oreste", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1915 à 1922 ?",
    options: ["Philippe Sudre Dartiguenave", "Louis Borno", "Sténio Vincent", "Élie Lescot"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1922 à 1930 ?",
    options: ["Louis Borno", "Sténio Vincent", "Élie Lescot", "Dartiguenave"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1930 à 1941 ?",
    options: ["Sténio Vincent", "Élie Lescot", "Dartiguenave", "Louis Borno"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1941 à 1946 ?",
    options: ["Élie Lescot", "Sténio Vincent", "Dumarais Estimé", "Paul Magloire"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1946 à 1950 ?",
    options: ["Dumarais Estimé", "Paul Magloire", "Élie Lescot", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1950 à 1956 ?",
    options: ["Paul Magloire", "François Duvalier", "Jean-Claude Duvalier", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1957 à 1971 ?",
    options: ["François Duvalier", "Jean-Claude Duvalier", "Paul Magloire", "Leslie Manigat"],
    answer: 0
  },
  {
    question: "Quel président haïtien a dirigé de 1971 à 1986 ?",
    options: ["Jean-Claude Duvalier", "François Duvalier", "Paul Magloire", "Sténio Vincent"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 1990 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Michel Martelly", "Jovenel Moïse"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 1995 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Michel Martelly", "Jovenel Moïse"],
    answer: 1
  },
  {
    question: "Quel président haïtien a été élu en 2000 ?",
    options: ["Jean-Bertrand Aristide", "René Préval", "Michel Martelly", "Jovenel Moïse"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 2010 ?",
    options: ["Michel Martelly", "René Préval", "Jovenel Moïse", "Aristide"],
    answer: 0
  },
  {
    question: "Quel président haïtien a été élu en 2016 et investi en 2017 ?",
    options: ["Michel Martelly", "Jovenel Moïse", "Claude Joseph", "René Préval"],
    answer: 1
  },
  {
    question: "Quel président haïtien a été assassiné en 2021 ?",
    options: ["Michel Martelly", "René Préval", "Jovenel Moïse", "Claude Joseph"],
    answer: 2
  },
  {
    question: "Quel est le nom de la devise nationale d’Haïti ?",
    options: ["Liberté, Égalité, Fraternité", "L’union fait la force", "Dieu et mon droit", "E Pluribus Unum"],
    answer: 1
  }
];
