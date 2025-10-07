export const artworks = {
  taharqa_mask: {
    description: 'A magnificent golden funeral mask belonging to Pharaoh Taharqa, one of the most powerful rulers of the Nubian dynasty. This masterpiece showcases the sophisticated metalworking techniques of ancient Nubian civilization.'
  },
  benin_bronze: {
    description: 'An exquisite bronze plaque from the royal palace of Benin, depicting court ceremonies and royal figures. These plaques adorned the pillars of the palace and represent the pinnacle of African bronze casting.'
  },
  kente_cloth: {
    description: 'A royal Kente cloth featuring traditional Ashanti patterns and colors. Each pattern tells a story and carries deep cultural significance, representing the rich textile traditions of West Africa.'
  },
  ethiopian_icon: {
    description: 'A beautiful religious icon painted in the distinctive Ethiopian Orthodox style, featuring Saint George and the Dragon. The artwork showcases the unique artistic traditions of Ethiopian Christianity.'
  },
  gelede_mask: {
    description: 'A ceremonial Gelede mask used in traditional Yoruba festivals to honor the spiritual power of women. The intricate carvings and vibrant colors reflect the sophisticated artistic traditions of the Yoruba people.'
  },
  dogon_figure: {
    description: 'A wooden ancestral figure from the Dogon people of Mali, representing the connection between the living and the ancestors. The sculpture embodies the Dogon cosmological beliefs and artistic excellence.'
  }
};

export const exhibitions = {
  kingdoms_nile: {
    description: 'Explore the magnificent civilizations that flourished along the Nile River, from ancient Egypt to the powerful Nubian kingdoms.'
  },
  west_african_empires: {
    description: 'Discover the wealth and power of the great West African empires: Ghana, Mali, and Songhai.'
  },
  contemporary_art: {
    description: 'A showcase of modern and contemporary African artists who continue the rich artistic traditions of the continent.'
  }
};

export default {
  ...artworks,
  ...exhibitions
};