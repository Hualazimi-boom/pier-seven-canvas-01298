const story = {
  "start": "pier",
  "items": {
    "ticket": "票戳",
    "key": "柜钥匙",
    "address": "地址"
  },
  "telegram": "致北岬灯塔守灯人。末班夜车自第七码头启程，经北岬旧站。请到临海一侧的蓝色雨棚下等候，车停一分钟。靠窗的位置留给你。若雾太浓，就把灯举过肩膀，我认得那道光。",
  "actions": {
    "stamp": {
      "label": "检票",
      "once": "stamp",
      "gain": [
        "ticket"
      ],
      "to": "stamped"
    },
    "unlock": {
      "label": "开柜",
      "needs": [
        "ticket"
      ],
      "once": "unlock",
      "gain": [
        "key",
        "address"
      ],
      "to": "opened"
    },
    "send": {
      "label": "发报",
      "needs": [
        "key",
        "address"
      ],
      "once": "send",
      "gain": [],
      "to": "sent"
    },
    "board": {
      "label": "上车",
      "routes": [
        {
          "when": "send",
          "to": "together"
        },
        {
          "when": "stamp",
          "to": "alone"
        },
        {
          "to": "stranded"
        }
      ]
    },
    "hall": {
      "label": "进候车厅",
      "to": "hall"
    },
    "box": {
      "label": "找失物柜",
      "to": "box"
    },
    "wire": {
      "label": "去电报室",
      "to": "wire"
    },
    "gate": {
      "label": "去检票窗",
      "to": "gate"
    },
    "back": {
      "label": "回站台",
      "to": "pier"
    },
    "shore": {
      "label": "走到栈桥",
      "to": "shore"
    }
  },
  "cards": {
    "pier": {
      "place": "七号站台",
      "title": "最后一班车",
      "body": "你值完了这座海港车站的最后一班夜岗。拆站的船明早靠岸，末班列车将带走留在岛上的人。口袋里，父亲的旧车票背面浮出一行铅笔字。",
      "quote": "“如果还想见我，去开七号柜。”",
      "choices": [
        "stamp",
        "unlock",
        "send",
        "board",
        "hall",
        "shore"
      ]
    },
    "hall": {
      "place": "候车厅",
      "title": "行李只剩一件",
      "body": "墙上的钟慢了七分钟。售票员走时留下了一把铜钥匙，用细线拴在检票钳上。钳口和你票根上的缺角形状相同。",
      "quote": "先检票，再去失物柜。",
      "choices": [
        "gate",
        "box",
        "wire",
        "board",
        "back"
      ]
    },
    "gate": {
      "place": "检票窗",
      "title": "一枚海鸥印",
      "body": "票面上有两个座号。父亲在海上失联之后，你每年都买两张票，另一张从未用过。",
      "quote": "压下检票钳，才能取下柜钥匙。",
      "choices": [
        "stamp",
        "back"
      ]
    },
    "stamped": {
      "place": "检票窗",
      "title": "第七次春潮",
      "body": "咔哒。票根多了一只展翅的海鸥，拴住钥匙的线松开了。父亲曾说，哪怕坐空车也要给海留一个窗口。",
      "quote": "七号柜的钥匙可以转动了。",
      "choices": [
        "unlock",
        "board",
        "back"
      ]
    },
    "box": {
      "place": "失物处",
      "title": "漆皮斑驳的七号柜",
      "body": "一段细线从柜门一直牵到检票窗。锁眼旁贴着你小时候画的小船。",
      "quote": "钥匙还连着检票钳吗？",
      "choices": [
        "unlock",
        "gate",
        "back"
      ]
    },
    "opened": {
      "place": "失物处",
      "title": "藏在票袋里的地址",
      "body": "你转动钥匙，柜门弹开，掉出一张寄往北岬灯塔的旧回执。七年来，每一次涨潮都有人来信，收信人却一直写着你的乳名。",
      "quote": "“我在等末班车的停靠地址。发报来，我就赶过去。”",
      "choices": [
        "wire",
        "send",
        "back"
      ]
    },
    "wire": {
      "place": "电报室",
      "title": "跨过海峡的铜线",
      "body": "发报机的绿灯仍然亮着。海峡另一头，守灯人还在等这最后一串短音。你可以寄出地址，也可以让这条线就此沉默。",
      "quote": "发出之后，末班车将在北岬多停一分钟。",
      "choices": [
        "send",
        "back"
      ]
    },
    "sent": {
      "place": "电报室",
      "title": "回音",
      "body": "纸带一寸寸吐出。接线员说，有一盏手提灯正顺着北岬的坡道跑下去。",
      "quote": "“收到。我带了你最爱吃的橘子。”",
      "choices": [
        "send",
        "board",
        "back"
      ]
    },
    "shore": {
      "place": "栈桥尽头",
      "title": "灯塔的暗号",
      "body": "长，短，短。那是父亲教你的晚安。七年了，有些夜里你仍然会隔海看见这样的光。",
      "quote": "车铃响过两遍，潮水淹没了第一块石阶。",
      "choices": [
        "hall",
        "back"
      ]
    },
    "stranded": {
      "place": "终幕",
      "title": "滞留",
      "body": "检票口不肯接收一张没有海鸥印的票。车尾的两点红光融进雾里，你在空站台坐到天亮。",
      "quote": "远处，拆站的船缓缓靠岸。",
      "choices": []
    },
    "alone": {
      "place": "终幕",
      "title": "独行",
      "body": "列车经过北岬，没有减速。你把另一张车票折成小船，放在对面空着的座位上。",
      "quote": "窗玻璃里，只有自己的倒影。",
      "choices": []
    },
    "together": {
      "place": "终幕",
      "title": "重逢",
      "body": "列车在北岬多停了一分钟。一只带着海盐的手推开车厢门，滚进来两颗橘子。你弯腰捡起一颗，把另一张票递过去。",
      "quote": "“我就知道，你给海留了一个窗口。”",
      "choices": []
    }
  }
};
