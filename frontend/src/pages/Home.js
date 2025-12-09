import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  const handleLogout = () => {

    navigate('/Login'); //Redirect to login page
  }
return(
    <>
    </>
)
}
