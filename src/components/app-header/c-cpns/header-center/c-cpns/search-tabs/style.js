import styled from "styled-components";

export const TabWrapper = styled.div`
  display: flex;
  
  .item {
    margin-right: 20px;

    &.active {
      text-decoration: underline;
    }
  }
`