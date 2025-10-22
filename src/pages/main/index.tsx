import {
  Heading,
  Image,
  ImageContainer,
  InnerContainer,
  MainContainer,
  TextContainer,
  Text,
  ProfileContainer,
  ProfileImage,
  ProfileImageContainer,
  LeftContainer,
  Container,
  Name,
  Date,
  ShareButton,
} from "./styles";
import image from "../../assets/images/drawers.jpg";
import character from "../../assets/images/avatar-michelle.jpg";
import ShareIcon from "../../assets/icons/icon-share.svg";
import Modal from "../modal";
import { useState } from "react";
const Main = () => {
  const [open, setOpen] = useState(false);
  const handleShare = (state: boolean) => {
    setOpen(!state);
  };
  return (
    <MainContainer>
      <InnerContainer>
        <ImageContainer>
          <Image src={image} />
        </ImageContainer>
        <TextContainer>
          <Heading>
            Shift the overall look and feel by <br /> adding these wonderful
            touches to <br /> furniture in your home
          </Heading>
          <Text>
            Ever been in a room and felt like something was missing? <br />{" "}
            Perhaps it felt slightly bare and uninviting. I’ve got some <br />{" "}
            simple tips to help you make any room feel complete.
          </Text>
          <ProfileContainer>
            <LeftContainer>
              <ProfileImageContainer>
                <ProfileImage src={character} />
              </ProfileImageContainer>
              <Container>
                <Name>Michelle Appleton</Name>
                <Date>28 Jun 2020</Date>
              </Container>
            </LeftContainer>
            <ShareButton onClick={() => handleShare(open)}>
              <ShareIcon />
            </ShareButton>
            {open && <Modal />}
          </ProfileContainer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
