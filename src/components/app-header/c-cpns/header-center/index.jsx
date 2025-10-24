import React, { memo, useState } from 'react'

import { CenterWrapper } from './style'
import SearchTitles from '@/asserts/data/search_title.json'
import IconSearchBar from '@/asserts/svg/icon_search-bar'
import SearchTabs from './c-cpns/search-tabs'
import SearchSections from './c-cpns/search-sections'

const HeaderCenter = memo((props) => {
  const {isSearch} = props

  const [tabIndex, setTabIndex] = useState(0)
  const titles = SearchTitles.map(item => item.title)

  return (
    <CenterWrapper>
      {
        !isSearch ? (
          <div className="search-bar">
            <div className="text">
              搜索房源和体验
            </div>
            <div className="icon">
              <IconSearchBar/>
            </div>
          </div>
        ): (
          <div className="search-detail">
            <SearchTabs titles={titles} tabClick={setTabIndex}></SearchTabs>
            <div className="infos">
              <SearchSections searchInfos={SearchTitles[tabIndex].searchInfos}></SearchSections>
            </div>
          </div>
        )
      }
    </CenterWrapper>
  )
})

export default HeaderCenter