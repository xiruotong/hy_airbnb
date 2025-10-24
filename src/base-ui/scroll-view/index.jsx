import React, { memo, useEffect, useRef, useState } from 'react'
import { ViewWrapper } from './style'

const ScrollView = memo((props) => {
  const [showRight, setShowRight] = useState(false)
  const [showLeft, setShowLeft] = useState(false)
  const [postIndex, setPostIndex] = useState(0)
  const totalDistanceRef = useRef()

  const scrollContentRef = useRef()
  useEffect(() => {
    const scrollWidth = scrollContentRef.current.scrollWidth
    const clientWidth = scrollContentRef.current.clientWidth
    const totalDistance = scrollWidth - clientWidth
    totalDistanceRef.current = totalDistance
    setShowRight(totalDistance > 0)
  }, [props.children])

  function controlClickHandle(isRight) {
    const newIndex = isRight ? postIndex+1 : postIndex-1
    const newEl = scrollContentRef.current.children[newIndex]
    const newElOffsetLeft = newEl.offsetLeft
    scrollContentRef.current.style.transform = `translate(-${newElOffsetLeft}px)`
    setPostIndex(newIndex)
    setShowRight(totalDistanceRef.current > newElOffsetLeft)
    setShowLeft(newElOffsetLeft > 0)
  }

  return (
    <ViewWrapper>
      {showLeft && <button onClick={e => controlClickHandle(false)}>左边按钮</button>}
      {showRight && <button onClick={e => controlClickHandle(true)}>右边按钮</button>}
      <div className="scorll-content" ref={scrollContentRef}>
        {props.children}
      </div>
    </ViewWrapper>
  )
})

ScrollView.propTypes = {}

export default ScrollView