import styled from "styled-components";

export const RightWrapper = styled.div`
  flex: 1px;
  display: flex;
  justify-content: flex-end;
  align-items: center;

  .btns {
    display: flex;
    box-sizing: content-box;

    .btn {
      height: 18px;
      line-height: 18px;
      cursor: pointer;
      border-radius: 22px;
    }

    &:hover {
      /* box-shadow: 0 4px 4px rgba(0, 0, 0, .18); */
      background-color: #f5f5f5;
    }
  }

  .profile {
    display: flex;
    align-items: center;
  }
`