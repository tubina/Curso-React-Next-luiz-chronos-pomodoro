import './styles/theme.css'
import './styles/global.css'  
import { Home } from './Pages/Home'
import { TaskContextProvider } from './contexts/TaskContext/TaskContextProvider'

export function App() {

   // const [numero, configurarNumero] = useState(0);

    //para um carregamento pesado usa o Lazy initialization
    // const [numero, configurarNumero] = useState(()=>{
        //return 0;
    // }); 
    // function handleCLick() {
    //     configurarNumero((prevState) => prevState + 1);
    // }
  
 
    return (
        // <Home state={state} setState={setState} />
       <TaskContextProvider>
        <Home />
       </TaskContextProvider>
          
    )
}