import Indicator from '@/base-ui/Indicator'
import React, { memo, useState } from 'react'
import { DemoWrapper } from './style'

const Demo = memo(() => {
  const name = ["abc", "def", "ghi", "jkl", "mno", "pqr", "stu", "vwx", "yz"]
  const [selectIndex, setSelectIndex] = useState(0)

  function toggleClickHandle(isNext) {
    let newIndex = isNext ? selectIndex + 1 : selectIndex - 1
    if(newIndex < 0) newIndex = name.length - 1
    if(newIndex > name.length -1) newIndex = 0
    setSelectIndex(newIndex)
    // console.log(newIndex)
  }

  return (
    <DemoWrapper>
      <div className="control">
        <button onClick={e => toggleClickHandle(false)}>上一个</button>
        <button onClick={e => toggleClickHandle(true)}>下一个</button>
      </div>
      <div className="list">
        <Indicator selectIndex={selectIndex}>
          {
            name.map((item) => {
              return <button key={item}>{item}</button>
            })
          }
        </Indicator>
      </div>
    </DemoWrapper>
  )
})

export default Demo