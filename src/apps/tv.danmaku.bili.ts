import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'tv.danmaku.bili',
  name: '哔哩哔哩',
  groups: [
    {
      key: 103,
      name: '局部广告-播放器广告倒计时',
      desc: '播放视频时，自动点击播放器左下角“几秒后将展示广告”浮层中的【取消】按钮',
      exampleUrls: [
        'https://raw.githubusercontent.com/moumouye/GKD_subscription/main/assets/screenshots/tv.danmaku.bili/103.png',
      ],
      rules: [
        {
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          ],
          matches: [
            '[text*="后将展示广告" || text*="后将播放广告"][visibleToUser=true] + [text="取消"][clickable=true][visibleToUser=true]',
          ],
          actionCd: 2000,
          snapshotUrls: [
            'https://i.gkd.li/i/1789954995487',
          ],
        },
      ],
    },
    {
      key: 104,
      name: '功能类-负反馈减少直播推荐-平板',
      desc: '在推荐视频长按反馈弹窗中，自动点击【减少直播推荐】',
      exampleUrls: [
        'https://raw.githubusercontent.com/moumouye/GKD_subscription/main/assets/screenshots/tv.danmaku.bili/104.png',
      ],
      rules: [
        {
          matches: [
            '[text="减少直播推荐"]',
          ],
          action: 'clickCenter',
          snapshotUrls: [
            'https://i.gkd.li/i/1790238525243',
          ],
        },
      ],
    },
    {
      key: 105,
      name: '功能类-负反馈我不想看-平板',
      desc: '在相关推荐视频更多操作弹窗中，自动点击【我不想看】',
      exampleUrls: [
        'https://raw.githubusercontent.com/moumouye/GKD_subscription/main/assets/screenshots/tv.danmaku.bili/105.png',
      ],
      rules: [
        {
          matches: [
            '[text="我不想看"]',
          ],
          action: 'clickCenter',
          snapshotUrls: [
            'https://i.gkd.li/i/1791607188533',
          ],
        },
      ],
    },
    {
      key: 106,
      name: '功能类-展开更多评论',
      desc: '在评论详情页中，自动点击底部的【展开更多评论】',
      exampleUrls: [
        'https://raw.githubusercontent.com/moumouye/GKD_subscription/main/assets/screenshots/tv.danmaku.bili/106.png',
      ],
      rules: [
        {
          order: -1,
          matchRoot: true,
          matches: [
            '@[clickable=true] > [text*="展开更多评论"]',
          ],
          actionCd: 300,
          snapshotUrls: [
            'https://i.gkd.li/i/1792688158716',
          ],
        },
      ],
    },
    {
      key: 107,
      name: '功能类-负反馈不喜欢此商品',
      desc: '在屏蔽推广弹窗中，自动点击【不喜欢此商品】',
      exampleUrls: [
        'https://raw.githubusercontent.com/moumouye/GKD_subscription/main/assets/screenshots/tv.danmaku.bili/107.png',
      ],
      rules: [
        {
          fastQuery: true,
          matches: [
            '[text="屏蔽推广"][visibleToUser=true]',
            '@[clickable=true] > [text="不喜欢此商品"][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/1794373214957',
            'https://i.gkd.li/i/1798387789461',
          ],
        },
      ],
    },
    {
      key: 108,
      name: '功能类-负反馈不感兴趣',
      desc: '在相关推荐视频更多操作弹窗中，自动点击【不感兴趣】',
      exampleUrls: [
        'https://raw.githubusercontent.com/moumouye/GKD_subscription/main/assets/screenshots/tv.danmaku.bili/108.png',
      ],
      rules: [
        {
          matches: [
            '[vid="content_layout"] > [vid="container"] > [name="androidx.compose.ui.platform.ComposeView"] > View > View > View > View[childCount=2] > [clickable=true][index=0] > [text="添加至稍后再看"][visibleToUser=true]',
            '[vid="content_layout"] > [vid="container"] > [name="androidx.compose.ui.platform.ComposeView"] > View > View > View > View[childCount=2] > @[clickable=true][index=1] > [text="不感兴趣"][visibleToUser=true]',
          ],
          action: 'clickCenter',
          snapshotUrls: [
            'https://i.gkd.li/i/1797352910628',
            'https://i.gkd.li/i/1798472545949',
          ],
        },
      ],
    },
  ],
});
