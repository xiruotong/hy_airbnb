import React, { memo } from 'react'
import { RightWrapper } from './style'
import IconGlobal from '@/asserts/svg/icon_global'
import IconMenu from '@/asserts/svg/icon_menu'
import IconAvatar from '@/asserts/svg/icon_avatar'

const HeaderRight = memo(() => {
  return (
   <RightWrapper>
    <div className="btns">
      <span className='btn'>登录</span>
      <span className='btn'>注册</span>
      <span className='btn'>
        <IconGlobal/>
      </span>
    </div>

    <div className="profile">
      <IconMenu/>
      <IconAvatar/>
    </div>
   </RightWrapper>
  )
})

export default HeaderRight