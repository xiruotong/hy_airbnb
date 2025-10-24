import styled from "styled-components";

export const ItemWrapper =  styled.div.withConfig({
  shouldForwardProp: (prop) => !['verifyColor', 'itemWidth'].includes(prop)
})`
  width: ${props => props.itemWidth};
  padding: 8px;
  box-sizing: border-box;
  margin: 8px 0;
  flex-shrink: 0;

  .inner {
    width: 100%;
    cursor: pointer;
    position: relative;
  }

  .swiper {
    position: relative;
    border-radius: 3px;
    overflow: hidden;
    
    .carousel-wrapper {
      position: relative;
      
      /* Antd Carousel 样式重置 */
      .ant-carousel {
        width: 100%;
        
        .slick-slider {
          width: 100%;
          
          .slick-list {
            border-radius: 3px;
            overflow: hidden;
          }
          
          .slick-track {
            display: flex !important;
          }
          
          .slick-slide {
            & > div {
              height: 100%;
            }
          }
        }
      }

      .indicator {
        position: absolute;
        bottom: 10px;
        width: 30%;
        margin: 0 auto;
        left: 0;
        right: 0;
        
        .dot-item {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 14.28%;

          .dot {
            width: 6px;
            height: 6px;
            background-color: #fff;
            border-radius: 50%;

            &.active {
              width: 8px;
              height: 8px;
            }

          }
        }
      }
      
      /* 自定义控制按钮 */
      .control {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 3;
        
        .btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 30px;
          height: 30px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          pointer-events: all;
          opacity: 0;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          
          &:hover {
            background: white;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          }
          
          svg {
            width: 16px;
            height: 16px;
            color: #333;
          }
          
          &.left {
            left: 10px;
          }
          
          &.right {
            right: 10px;
          }
        }
      }
      
      &:hover {
        .control .btn {
          opacity: 1;
        }
      }
    }
  }

  .cover {
    position: relative;
    width: 100%;
    padding: 66.66% 0 0; /* 3:2 比例 */
    border-radius: 3px;
    overflow: hidden;

    img {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }
  }

  .desc {
    margin: 10px 0 5px;
    font-size: 12px;
    font-weight: 700;
    color: ${props => props.verifyColor};
  }

  .name {
    font-size: 16px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.2;
    height: 2.4em;
  }

  .price {
    margin: 8px 0;
    font-size: 14px;
    color: #333;
    font-weight: 600;
  }
`;