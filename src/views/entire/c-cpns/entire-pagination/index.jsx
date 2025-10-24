// import PropTypes from 'prop-types'

import Pagination from '@mui/material/Pagination';
import React, { memo } from 'react'
import { PaginationWrapper } from './style'
import { useSelector, useDispatch } from 'react-redux';
import { current } from '@reduxjs/toolkit';
import RoomItem from '@/components/room-item';
import { changeCurrentPageAction, fetchRoomListAction } from '@/store/modules/entire/createActions';

const EntirePagination = memo((props) => {
  const {totalCount, currentPage, roomList} = useSelector((state) => ({
    totalCount: state.entire.totalCount,
    currentPage: state.entire.currentPage,
    roomList: state.entire.roomList
  }))

  const totalPage = Math.ceil(totalCount / 20)
  const startCount = currentPage * 20 + 1
  const endCount = (currentPage + 1 ) * 20

  const dispatch = useDispatch()
  function pageChangeHandle(event, pageCount) {
    // console.log(pageCount);
    // 更新最新的页码
    // dispatch(changeCurrentPageAction(pageCount - 1))
    // dispatch(fetchRoomListAction())
    dispatch(fetchRoomListAction(pageCount - 1))
  }

  return (
    <PaginationWrapper>
      {
        !!roomList.length && (
          <div className="info">
            <Pagination count={totalPage} onChange={pageChangeHandle}/>
            <div className="desc">
              第 {startCount} - {endCount} 的房源，共 {totalCount} 条
            </div>
          </div>
        )
      }
    </PaginationWrapper>
  )
})

EntirePagination.propTypes = {}

export default EntirePagination