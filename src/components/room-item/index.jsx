import PropTypes from 'prop-types'
import React, { memo, useRef, useState } from 'react'
import { ItemWrapper } from './style'
import { Carousel } from 'antd'
import IconArrowLeft from '@/asserts/svg/icon_arrow_left'
import IconArrowRight from '@/asserts/svg/icon_arrow_right'
import Indicator from '@/base-ui/Indicator'
import classNames from 'classnames'


const RoomItem = memo((props) => {
  const { itemData, itemWidth = "25%", itemClick } = props
  const [selectIndex, setSelectIndex] = useState(0)
  const sliderRef = useRef()

  function controlClickHandle(isRight = true, event) {
    isRight ? sliderRef.current.next() : sliderRef.current.prev()

    let newIndex = isRight ? selectIndex + 1 : selectIndex - 1
    if(newIndex < 0) newIndex = itemData.picture_urls.length -1
    if(newIndex > itemData.picture_urls.length -1) newIndex = 0
    setSelectIndex(newIndex)

    // 阻止事件冒泡
    event.stopPropagation()
  }

  function itemClickHandle() {
    if (itemClick) itemClick(itemData)
  }

  const pictureElement = (
    <div className="cover">
      <img src={itemData.picture_url} alt="" />
    </div>
  )

  const sliderElement = (
    <div className="swiper">
      <div className="carousel-wrapper">
        <Carousel dots={false} ref={sliderRef}>
          {itemData.picture_urls?.map(item => (
            <div className="cover" key={item}>
              <img src={item} alt="" />
            </div>
          ))}
        </Carousel>

        <div className="indicator">
          <Indicator selectIndex = {selectIndex}>
            {
              itemData.picture_urls?.map((item, index) => {
                return (
                  <div className="dot-item" key={item}>
                    <span className={classNames("dot", {active: selectIndex === index })}></span>
                  </div>
                )
              })
            }
          </Indicator>
        </div>
        
        {/* 自定义控制按钮 */}
        {itemData.picture_urls?.length > 1 && (
          <div className="control">
            <div className="btn left" onClick={e => controlClickHandle(false, e)}>
              <IconArrowLeft />
            </div>
            <div className="btn right" onClick={e => controlClickHandle(true, e)}>
              <IconArrowRight />
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <ItemWrapper 
      verifyColor={itemData?.verify_info?.text_color || "#39576a"} 
      itemWidth={itemWidth}
      onClick={itemClickHandle}
    >
      <div className="inner">
        {!itemData.picture_urls ? pictureElement : sliderElement}
        <div className="desc">
          {itemData.verify_info.messages.join("·")}
        </div>
        <div className="name">
          {itemData.name}
        </div>
        <div className="price">
          ￥{itemData.price}/晚
        </div>
      </div>
    </ItemWrapper>
  )
})

RoomItem.propTypes = {
  itemData: PropTypes.object
}

export default RoomItem