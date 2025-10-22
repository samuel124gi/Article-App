import styled from "@emotion/styled";
import colors from "../../styles/color";

export const MainContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100vw;
  background-color: ${colors.primary01};
`;

export const InnerContainer = styled.div`
  width: 700px;
  background-color: ${colors.white};
  border-radius: 10px;
  display: flex;
  gap: 40px;
`;

export const ImageContainer = styled.div`
  width: 285px;
  height: 280px;
  border-radius: 10px 0px 0px 10px;
  overflow: hidden;
`;

export const Heading = styled.h1`
  color: ${colors.secondary03};
  font-size: 20px;
  line-height: 130%;
  font-weight: bold;
  letter-spacing: 0.25px;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const TextContainer = styled.div`
  display: flex;
  gap: 24px;
  justify-content: center;
  flex-direction: column;
`;
export const Text = styled.p`
  font-weight: 300;
  color: ${colors.secondary01};
  font-size: 13px;
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;
export const ProfileContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
`;
export const ProfileImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ProfileImageContainer = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
`;
export const Name = styled.p`
  font-size: 13px;
  line-height: 140%;
  color: ${colors.secondary03};
  font-weight: bold;
`;
export const LeftContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;
export const Date = styled.p`
  font-size: 13px;
  line-height: 140%;
  color: ${colors.secondary02};
  font-weight: 500;
`;
export const ShareButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  background-color: ${colors.primary01};
`;
