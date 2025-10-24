import styled from "styled-components";

export const TapsWrapper = styled.div`
  display:  flex;

  .item {
    box-sizing: border-box;
    padding: 14px 16px;
    margin-right: 16px;
    border-radius: 3px;
    font-size: 17px;
    text-align: center;
    border: 0.5px solid #D8D8D8;
    white-space: nowrap;
    cursor: pointer;
    
    &.active {
      background-color: ${props => props.theme.color.secondaryColor};
      color: #D8D8D8;
    }
  }
`