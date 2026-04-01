export interface Lesson {
  id: number;
  title: string;
}

export interface Module {
  moduleId: number;
  moduleTitle: string;
  lessons: Lesson[];
}

export const curriculum: Module[] = [
  {
    moduleId: 1,
    moduleTitle: "Module 1: Introduction to Economics",
    lessons: [
      { id: 1, title: "What Is Economics" },
      { id: 2, title: "Human Wants" },
      { id: 3, title: "Goods And Services" },
    ]
  },
  {
    moduleId: 2,
    moduleTitle: "Module 2: About Economy",
    lessons: [
      { id: 4, title: "Economy – Its Meaning And Types" },
      { id: 5, title: "Central Problems Of An Economy" },
      { id: 6, title: "Basic Economic Activities" },
    ]
  },
  {
    moduleId: 3,
    moduleTitle: "Module 3: Producing Goods and Services",
    lessons: [
      { id: 7, title: "Production" },
      { id: 8, title: "Cost And Revenue" },
    ]
  },
  {
    moduleId: 4,
    moduleTitle: "Module 4: Distribution of Goods and Services",
    lessons: [
      { id: 9, title: "Demand" },
      { id: 10, title: "Supply" },
      { id: 11, title: "Determination Of Price And Quantity" },
      { id: 12, title: "Market" },
      { id: 13, title: "Role Of Government In Determination Of Price And Quantity" },
    ]
  },
  {
    moduleId: 5,
    moduleTitle: "Module 5: Money, Banking and Insurance",
    lessons: [
      { id: 14, title: "Money And Its Role" },
      { id: 15, title: "Banking And Credit" },
      { id: 16, title: "Saving And Insurance" },
    ]
  },
  {
    moduleId: 6,
    moduleTitle: "Module 6: Presentation and Analysis of Data in Economics",
    lessons: [
      { id: 17, title: "Collection And Presentation Of Data" },
      { id: 18, title: "Analysis Of Data" },
    ]
  },
  {
    moduleId: 7,
    moduleTitle: "Module 7: Indian Economy",
    lessons: [
      { id: 19, title: "An Overview Of Indian Economy" },
      { id: 20, title: "Sectoral Aspects Of Indian Economy" },
      { id: 21, title: "Challenges Of Indian Economy" },
      { id: 22, title: "Indian Economy In The Global Context" },
    ]
  }
];
