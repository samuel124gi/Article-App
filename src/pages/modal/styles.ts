import styled from "@emotion/styled";
import colors from "../../styles/color";

export const MainContainer = styled.div`
  width: 248px;
  right: -120px;
  bottom: 50px;
  height: 55px;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 32px;
  border-radius: 10px;
  position: absolute;
  background-color: ${colors.secondary03};
`;
export const Text = styled.h1`
  font-size: 13px;
  line-height: 140%;
  letter-spacing: 25%;
  color: ${colors.secondary02};
`;
