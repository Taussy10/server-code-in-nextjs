// For keeping fonts 
// search it how to import google font it in nextJS and you will get it
import { Inter, Lusitana } from 'next/font/google'

// export for using it any file 
export const inter = Inter({subsets:['latin']})
export const lusitana = Lusitana({
    weight: ["400", "700"],
    subsets:['latin']
})
