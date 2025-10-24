import styled from "styled-components";

export const ItemWrapper = styled.div`
  flex-shrink: 0;
  width: 25%;

  .inner {
    padding: 8px;
    /* overflow: hidden; */
    
    .item-info {
      position: relative;
      border-radius: 3px;
      overflow: hidden;
    }
  }

  .cover {
    width: 100%;
  }

  .bg-cover {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 60%;
    /* background-image: ; */
  }
`