import { MainContainer, Text } from "./styles";
import Facebook from "../../assets/icons/icon-facebook.svg";
import Twitter from "../../assets/icons/icon-twitter.svg";
import Pinteres from "../../assets/icons/icon-pinterest.svg";
const Modal = () => {
  return (
    <MainContainer>
      <Text>SHARE</Text>
      <Facebook />
      <Twitter />
      <Pinteres />
    </MainContainer>
  );
};

export default Modal;
