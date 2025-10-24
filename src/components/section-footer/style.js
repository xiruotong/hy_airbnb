import styled from "styled-components";

export const FooterWrapper = styled.div`
  display: flex;
  margin-top: 10px;

  .info {
    cursor: pointer;
    display: flex;
    align-items: center;
    color: ${props => props.color};
  }
`