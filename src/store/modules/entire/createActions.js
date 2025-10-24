import { getEntireRoomList } from "@/servies/modules/entire"
import * as actionTyped from "./constants"

export const changeCurrentPageAction = (currentPage) => ({
  type: actionTyped.CHANGE_CURRENT_PAGE,
  currentPage
});

export const changeRoomListAction = (roomList) => ({
  type: actionTyped.CHANGE_ROOM_LIST,
  roomList
});

export const changeTotalCountAction = (totalCount) => ({ // 修正方法名的拼写
  type: actionTyped.CHANGE_TOTAL_COUNT,
  totalCount
});

export const changeIsLoadingAction = (isLoading) => ({
  type: actionTyped.CHANGE_IS_LOADING,
  isLoading
})

export const fetchRoomListAction = (page) => {
  return async (dispatch, getState) => {
    try {
      dispatch(changeCurrentPageAction(page));

      dispatch(changeIsLoadingAction(true))
      
      // const currentPage = getState().entire.currentPage;
      // console.log(currentPage);
      // const res = await getEntireRoomList((currentPage || 1) * 20); // 如果 currentPage 不存在，则默认为 1
      const res = await getEntireRoomList(page * 20);
      dispatch(changeIsLoadingAction(false))
      const roomList = res.list;
      const totalCount = res.totalCount;
      dispatch(changeRoomListAction(roomList));
      dispatch(changeTotalCountAction(totalCount)); // 修正方法名的拼写
    } catch (error) {
      console.error('Failed to fetch room list:', error);
      // 这里可以分派一个错误处理 action
    }
  };
};
