import PropTypes from 'prop-types'
import React, { memo, useEffect, useState } from 'react'
import {CSSTransition, SwitchTransition} from "react-transition-group"

import { BrowserWrapper } from './style'
import IconClose from '@/asserts/svg/icon_close'
import Indicator from '../Indicator'
import classNames from 'classnames'

const PictureBrowser = memo((props) => {
  const {pictureUrls, closeClick} = props
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isNext, setIsNext] = useState(true)
  const [showList, setShowList] = useState(true)
  // 当图片浏览器展示出来时 滚动的功能消失
  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  function closeBtnClickHandle() {
    if(closeClick) closeClick()
  }

  function controlBtnHandle(isNext = true) {
    let newIndex = isNext ? currentIndex + 1: currentIndex - 1
    if(newIndex < 0) newIndex = pictureUrls.length - 1
    if(newIndex > pictureUrls.length - 1) newIndex = 0
    setCurrentIndex(newIndex)
    setIsNext(isNext)
  }

  function bottomItemClickHandle(index) {
    setIsNext(index > currentIndex)
    setCurrentIndex(index)

  }

  return (
    <BrowserWrapper isNext={isNext} showList={showList}>
      <div className="top">
        <div className="close-btn" onClick={closeBtnClickHandle}>
          <IconClose/>
        </div>
      </div>
      <div className="slider">
        <div className="control">
          <div className="btn left" onClick = {()=>controlBtnHandle(false)}>
            <IconClose/>
          </div>
          <div className="btn right" onClick = {()=>controlBtnHandle(true)}>
            <IconClose/>
          </div>
        </div>
        <div className="picture">
          <SwitchTransition mode='out-in'>
            <CSSTransition
              key={pictureUrls[currentIndex]}
              classNames="pic"
              timeout={200}
            >
              <img src={pictureUrls[currentIndex]} alt="" />
            </CSSTransition>
          </SwitchTransition>
        </div>
      </div>
      <div className="indicator">
        <div className="info">
          <div className="desc">
            <div className="count">
              <span>{currentIndex+1}/{pictureUrls.length}:</span>
              <span>room apartment图片{currentIndex+1}</span>
            </div>
            <div className="toggle" onClick={e => setShowList(!showList)}>
              <span>隐藏照片列表</span>
              {showList ? "△" : "○"}
            </div>
          </div>
          <div className="list">
            <Indicator selectIndex = {currentIndex}>
              {
                pictureUrls.map((item, index) => {
                  return (
                    <div 
                      className={classNames("item", {active: currentIndex === index})} 
                      key={item}
                      onClick={e => bottomItemClickHandle(index)}
                    >
                      <img src={item} alt="" />
                    </div>
                  )
                })
              }
            </Indicator>
          </div>
        </div>
      </div>
    </BrowserWrapper>
  )
})

PictureBrowser.propTypes = {
  pictureUrls: PropTypes.array
}

export default PictureBrowser