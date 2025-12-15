import Actionbar from "../ActionBar/actionbar.js";
import logo from'./logo.png';

const TopHeader = (props) => {
  return (
    <div style="display:flex;flexDirection:row;justifyContent:left">

    <img src={logo} alt="logo"/>
    <Actionbar/>
    </div>
  );
};

export default TopHeader;
