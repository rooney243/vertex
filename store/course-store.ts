import { create } from 'zustand'

interface CourseState {
  courseData: {
    title: string
    subtitle: string
    categoryId: string
    subCategoryId: string
    image: string
    description: string
    price: number,
    tags:[],
    sections:[]
  }

  completedSteps: string[]

    activeTab: string

    courseId:string

  setActiveTab: (tab: string) => void

  updateCourseData: (
    data: Partial<CourseState['courseData']>
  ) => void

  completeStep: (step: string) => void

  resetCourseData: () => void

  setCourseId: (courseId:string) => void
}

export const useCourseStore = create<CourseState>((set) => ({

  courseData: {
    title: '',
    subtitle: '',
    categoryId: '',
    subCategoryId: '',
    image: '',
    description: '',
    price: 0,
    tags:[],
    sections:[]
  },
courseId:'',
  completedSteps: [],

activeTab:'basic',

setActiveTab:(data)=>{
    set({
        activeTab:data
    })
},

 updateCourseData: (data) =>
  set((state) => ({
    courseData: {
      ...state.courseData,
      ...data,
    },
  })),

  setCourseId:(courseId)=>set({courseId}),
    
  completeStep: (step) =>
    set((state) => ({
      completedSteps: state.completedSteps.includes(step)
        ? state.completedSteps
        : [...state.completedSteps, step],
    })),



  resetCourseData: () =>
    set({
      courseData: {
        title: '',
        subtitle: '',
        categoryId: '',
        subCategoryId: '',
        image: '',
        description: '',
        price: 0,
        tags:[],
        sections:[]
      },

      completedSteps: [],
    }),
}))