import PropTypes from 'prop-types'
import React, { memo, useEffect, useRef } from 'react'
import { IndicatorWrapper } from './style'

const Indicator = memo((props) => {
  const { selectIndex = 0 } = props
  const contentRef = useRef()

  useEffect(() => {
    // 获取selectedIndex对应的item
    const selectItemEl = contentRef.current.children[selectIndex]
    const itemLeft = selectItemEl.offsetLeft
    const itemWidth = selectItemEl.offsetWidth
    // console.log(itemLeft)

    // 获取content宽度
    const contentWidth = contentRef.current.offsetWidth
    // console.log(itemLeft, itemWidth, contentWidth)
    const contentScroll = contentRef.current.scrollWidth

    // 计算selectIndex距离
    let distance = itemLeft + itemWidth * 0.5 - contentWidth * 0.5

    if(distance < 0) distance = 0
    const totalDistance = contentScroll - contentWidth
    if(distance > totalDistance) distance = totalDistance

    contentRef.current.style.transform = `translateX(${-distance}px)`

  }, [selectIndex])

  return (
    <IndicatorWrapper>
      <div className="i-content" ref={contentRef}>
        {
          props.children
        }
      </div>
    </IndicatorWrapper>
  )
})

Indicator.propTypes = {
  selectedIndex: PropTypes.number
}

export default Indicator