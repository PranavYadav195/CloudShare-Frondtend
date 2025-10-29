import { Files, Layout, LayoutDashboard, Subscript, TerminalSquareIcon, Upload } from 'lucide-react'
import dashboard from './dashboard.png'
import JohnDoe from './JohnDoe.jpeg'


export const assets={
  dashboard,
  JohnDoe
}

export const features=[
  {
    iconName:"ArrowUpCircle",
    iconColor:"text-purple-500",
    title:"easy file updlad",
    description:"upload your files with a single click and share them with anyone, anywhere."
  },
  {
    iconName:"Lock",
    iconColor:"text-green-500",
    title:"secure and private",   
    description:"your files are encrypted and stored securely, ensuring your privacy is always protected."
  },
  { iconName:"Cloud", 
    iconColor:"text-blue-500",
    title:"access anywhere",
    description:"access your files from any device, at any time, with our cloud-based storage solution."
  },
  { iconName:"Users",
    iconColor:"text-yellow-500",
    title:"collaborate easily",
    description:"share files and collaborate with others seamlessly, making teamwork more efficient."
  }
]

export const SIDE_MENU_DATA=[
   {
    id:"01",
    label:"Dashboard",
    icon:LayoutDashboard,
    path:"/dashboard"
   },
   {    
    id:"02",
    label:"Upload",
    icon:Upload,  
    path:"/upload"  

   },
    {
    id:"03",
    label:"My Files",
    icon:Files,
    path:"/myfiles",
   }
   ,{
    id:"04",
    label:"Subscription",
    icon:Subscript, 
    path:"/subscription"
   },{
    id:"05",
    label:"Transaction",
    icon:TerminalSquareIcon,  
    path:"/transaction"
   }
  
]