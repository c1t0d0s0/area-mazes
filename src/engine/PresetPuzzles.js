import { AreaMazeModel } from './AreaMazeModel.js';

export const PRESET_PUZZLES = [
  {
    "id": "level_1",
    "title": "入門 1: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 3,
        "area": 12
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 10,
        "h": 3,
        "area": 30
      }
    ],
    "clues": {
      "A_area": 12,
      "A_h": 3,
      "B_area": 18,
      "C_h": 3
    },
    "question": {
      "targetId": "C",
      "type": "w"
    },
    "solution": 10
  },
  {
    "id": "level_2",
    "title": "入門 2: 上下の連鎖",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 3,
        "area": 12
      },
      {
        "id": "B",
        "x": 0,
        "y": 3,
        "w": 4,
        "h": 5,
        "area": 20
      }
    ],
    "clues": {
      "A_area": 12,
      "A_h": 3,
      "B_area": 20
    },
    "question": {
      "targetId": "B",
      "type": "h"
    },
    "solution": 5
  },
  {
    "id": "level_3",
    "title": "入門 3: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 4,
        "area": 12
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 8,
        "h": 3,
        "area": 24
      }
    ],
    "clues": {
      "A_area": 12,
      "A_h": 4,
      "B_area": 20,
      "C_h": 3
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 24
  },
  {
    "id": "level_4",
    "title": "入門 4: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 5,
        "area": 20
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 4,
        "h": 5,
        "area": 20
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 8,
        "h": 5,
        "area": 40
      }
    ],
    "clues": {
      "A_area": 20,
      "A_h": 5,
      "B_area": 20,
      "C_h": 5
    },
    "question": {
      "targetId": "C",
      "type": "w"
    },
    "solution": 8
  },
  {
    "id": "level_5",
    "title": "入門 5: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 4,
        "area": 12
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 7,
        "h": 5,
        "area": 35
      }
    ],
    "clues": {
      "A_area": 12,
      "A_h": 4,
      "B_area": 16,
      "C_h": 5
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 35
  },
  {
    "id": "level_6",
    "title": "入門 6: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 10,
        "h": 3,
        "area": 30
      }
    ],
    "clues": {
      "A_area": 16,
      "A_h": 4,
      "B_area": 24,
      "C_h": 3
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 30
  },
  {
    "id": "level_7",
    "title": "入門 7: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 3,
        "area": 15
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 4,
        "h": 3,
        "area": 12
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 9,
        "h": 4,
        "area": 36
      }
    ],
    "clues": {
      "A_area": 15,
      "A_h": 3,
      "B_area": 12,
      "C_h": 4
    },
    "question": {
      "targetId": "C",
      "type": "w"
    },
    "solution": 9
  },
  {
    "id": "level_8",
    "title": "入門 8: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 10,
        "h": 4,
        "area": 40
      }
    ],
    "clues": {
      "A_area": 24,
      "A_h": 4,
      "B_area": 16,
      "C_h": 4
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 40
  },
  {
    "id": "level_9",
    "title": "入門 9: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 5,
        "area": 20
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 5,
        "h": 5,
        "area": 25
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 9,
        "h": 4,
        "area": 36
      }
    ],
    "clues": {
      "A_area": 20,
      "A_h": 5,
      "B_area": 25,
      "C_h": 4
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 36
  },
  {
    "id": "level_10",
    "title": "入門 10: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 4,
        "area": 12
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 9,
        "h": 4,
        "area": 36
      }
    ],
    "clues": {
      "A_area": 12,
      "A_h": 4,
      "B_area": 24,
      "C_h": 4
    },
    "question": {
      "targetId": "C",
      "type": "w"
    },
    "solution": 9
  },
  {
    "id": "level_11",
    "title": "入門 11: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 3,
        "h": 4,
        "area": 12
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 8,
        "h": 5,
        "area": 40
      }
    ],
    "clues": {
      "A_area": 20,
      "A_h": 4,
      "B_area": 12,
      "C_h": 5
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 40
  },
  {
    "id": "level_12",
    "title": "入門 12: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 5,
        "h": 3,
        "area": 15
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 11,
        "h": 4,
        "area": 44
      }
    ],
    "clues": {
      "A_area": 18,
      "A_h": 3,
      "B_area": 15,
      "C_h": 4
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 44
  },
  {
    "id": "level_13",
    "title": "入門 13: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 7,
        "h": 4,
        "area": 28
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 11,
        "h": 3,
        "area": 33
      }
    ],
    "clues": {
      "A_area": 16,
      "A_h": 4,
      "B_area": 28,
      "C_h": 3
    },
    "question": {
      "targetId": "C",
      "type": "w"
    },
    "solution": 11
  },
  {
    "id": "level_14",
    "title": "入門 14: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 3,
        "area": 15
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 11,
        "h": 5,
        "area": 55
      }
    ],
    "clues": {
      "A_area": 15,
      "A_h": 3,
      "B_area": 18,
      "C_h": 5
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 55
  },
  {
    "id": "level_15",
    "title": "入門 15: 基本トレーニング",
    "difficulty": "Easy",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 12,
        "h": 4,
        "area": 48
      }
    ],
    "clues": {
      "A_area": 24,
      "A_h": 4,
      "B_area": 24,
      "C_h": 4
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 48
  },
  {
    "id": "level_16",
    "title": "初級 1: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 5,
        "area": 30
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 4,
        "h": 9,
        "area": 36
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "D",
        "x": 0,
        "y": 9,
        "w": 10,
        "h": 3,
        "area": 30
      }
    ],
    "clues": {
      "B_area": 36,
      "C_area": 24,
      "C_w": 6,
      "D_w": 10
    },
    "question": {
      "targetId": "A",
      "type": "h"
    },
    "solution": 5
  },
  {
    "id": "level_17",
    "title": "初級 2: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 3,
        "area": 15
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 6,
        "h": 9,
        "area": 54
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 5,
        "h": 6,
        "area": 30
      },
      {
        "id": "D",
        "x": 0,
        "y": 9,
        "w": 11,
        "h": 4,
        "area": 44
      }
    ],
    "clues": {
      "A_area": 15,
      "C_area": 30,
      "C_w": 5
    },
    "question": {
      "targetId": "B",
      "type": "h"
    },
    "solution": 9
  },
  {
    "id": "level_18",
    "title": "初級 3: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 3,
        "area": 15
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 6,
        "h": 7,
        "area": 42
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "D",
        "x": 0,
        "y": 7,
        "w": 11,
        "h": 4,
        "area": 44
      }
    ],
    "clues": {
      "A_area": 15,
      "A_h": 3,
      "B_area": 42,
      "B_w": 6
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 20
  },
  {
    "id": "level_19",
    "title": "初級 4: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 5,
        "area": 25
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 7,
        "h": 11,
        "area": 77
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 5,
        "h": 6,
        "area": 30
      },
      {
        "id": "D",
        "x": 0,
        "y": 11,
        "w": 12,
        "h": 5,
        "area": 60
      }
    ],
    "clues": {
      "A_area": 25,
      "A_w": 5,
      "B_area": 77,
      "B_w": 7
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 30
  },
  {
    "id": "level_20",
    "title": "初級 5: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 5,
        "area": 25
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 7,
        "h": 9,
        "area": 63
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "D",
        "x": 0,
        "y": 9,
        "w": 12,
        "h": 4,
        "area": 48
      }
    ],
    "clues": {
      "A_area": 25,
      "A_h": 5,
      "C_area": 20,
      "D_w": 12
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 63
  },
  {
    "id": "level_21",
    "title": "初級 6: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 4,
        "h": 9,
        "area": 36
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 5,
        "h": 5,
        "area": 25
      },
      {
        "id": "D",
        "x": 0,
        "y": 9,
        "w": 9,
        "h": 5,
        "area": 45
      }
    ],
    "clues": {
      "A_area": 20,
      "A_w": 5,
      "C_area": 25,
      "D_w": 9
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 36
  },
  {
    "id": "level_22",
    "title": "初級 7: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 7,
        "h": 10,
        "area": 70
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 6,
        "h": 6,
        "area": 36
      },
      {
        "id": "D",
        "x": 0,
        "y": 10,
        "w": 13,
        "h": 5,
        "area": 65
      }
    ],
    "clues": {
      "B_area": 70,
      "B_w": 7,
      "C_area": 36,
      "D_w": 13
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 24
  },
  {
    "id": "level_23",
    "title": "初級 8: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 7,
        "h": 7,
        "area": 49
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "D",
        "x": 0,
        "y": 7,
        "w": 13,
        "h": 5,
        "area": 65
      }
    ],
    "clues": {
      "A_area": 18,
      "A_w": 6,
      "B_area": 49,
      "D_w": 13
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 24
  },
  {
    "id": "level_24",
    "title": "初級 9: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 6,
        "h": 10,
        "area": 60
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 4,
        "h": 6,
        "area": 24
      },
      {
        "id": "D",
        "x": 0,
        "y": 10,
        "w": 10,
        "h": 5,
        "area": 50
      }
    ],
    "clues": {
      "A_area": 16,
      "A_h": 4,
      "C_area": 24,
      "D_area": 50,
      "D_h": 5
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 60
  },
  {
    "id": "level_25",
    "title": "初級 10: 面積比の入門",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 3,
        "area": 9
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 5,
        "h": 7,
        "area": 35
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 3,
        "h": 4,
        "area": 12
      },
      {
        "id": "D",
        "x": 0,
        "y": 7,
        "w": 8,
        "h": 3,
        "area": 24
      }
    ],
    "clues": {
      "A_area": 9,
      "A_h": 3,
      "C_area": 12,
      "D_area": 24,
      "D_h": 3
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 35
  },
  {
    "id": "level_26",
    "title": "初級 11: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 6,
        "area": 24
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 6,
        "area": 48
      },
      {
        "id": "C",
        "x": 0,
        "y": 6,
        "w": 4,
        "h": 7,
        "area": 28
      },
      {
        "id": "D",
        "x": 4,
        "y": 6,
        "w": 8,
        "h": 7,
        "area": 56
      }
    ],
    "clues": {
      "A_area": 24,
      "A_w": 4,
      "B_area": 48,
      "D_area": 56
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 28
  },
  {
    "id": "level_27",
    "title": "初級 12: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 6,
        "area": 36
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 4,
        "h": 6,
        "area": 24
      },
      {
        "id": "C",
        "x": 0,
        "y": 6,
        "w": 6,
        "h": 5,
        "area": 30
      },
      {
        "id": "D",
        "x": 6,
        "y": 6,
        "w": 4,
        "h": 5,
        "area": 20
      }
    ],
    "clues": {
      "A_area": 36,
      "A_h": 6,
      "B_area": 24,
      "D_area": 20
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 30
  },
  {
    "id": "level_28",
    "title": "初級 13: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 5,
        "area": 30
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 7,
        "h": 5,
        "area": 35
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "D",
        "x": 6,
        "y": 5,
        "w": 7,
        "h": 4,
        "area": 28
      }
    ],
    "clues": {
      "A_area": 30,
      "B_area": 35,
      "B_h": 5,
      "C_area": 24
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 28
  },
  {
    "id": "level_29",
    "title": "初級 14: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 5,
        "area": 15
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 5,
        "h": 5,
        "area": 25
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 3,
        "h": 6,
        "area": 18
      },
      {
        "id": "D",
        "x": 3,
        "y": 5,
        "w": 5,
        "h": 6,
        "area": 30
      }
    ],
    "clues": {
      "A_area": 15,
      "B_area": 25,
      "D_area": 30,
      "D_h": 6
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 18
  },
  {
    "id": "level_30",
    "title": "初級 15: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 3,
        "area": 15
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "D",
        "x": 5,
        "y": 3,
        "w": 6,
        "h": 4,
        "area": 24
      }
    ],
    "clues": {
      "A_area": 15,
      "C_area": 20,
      "C_w": 5,
      "D_area": 24
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 18
  },
  {
    "id": "level_31",
    "title": "初級 16: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 8,
        "h": 3,
        "area": 24
      },
      {
        "id": "C",
        "x": 0,
        "y": 3,
        "w": 6,
        "h": 6,
        "area": 36
      },
      {
        "id": "D",
        "x": 6,
        "y": 3,
        "w": 8,
        "h": 6,
        "area": 48
      }
    ],
    "clues": {
      "A_area": 18,
      "A_w": 6,
      "B_area": 24,
      "C_area": 36
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 48
  },
  {
    "id": "level_32",
    "title": "初級 17: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 5,
        "area": 15
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 8,
        "h": 5,
        "area": 40
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 3,
        "h": 7,
        "area": 21
      },
      {
        "id": "D",
        "x": 3,
        "y": 5,
        "w": 8,
        "h": 7,
        "area": 56
      }
    ],
    "clues": {
      "A_area": 15,
      "A_h": 5,
      "B_area": 40,
      "C_area": 21
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 56
  },
  {
    "id": "level_33",
    "title": "初級 18: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3,
        "h": 4,
        "area": 12
      },
      {
        "id": "B",
        "x": 3,
        "y": 0,
        "w": 8,
        "h": 4,
        "area": 32
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 3,
        "h": 6,
        "area": 18
      },
      {
        "id": "D",
        "x": 3,
        "y": 4,
        "w": 8,
        "h": 6,
        "area": 48
      }
    ],
    "clues": {
      "A_area": 12,
      "B_area": 32,
      "C_area": 18,
      "C_h": 6
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 48
  },
  {
    "id": "level_34",
    "title": "初級 19: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 5,
        "area": 30
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 8,
        "h": 5,
        "area": 40
      },
      {
        "id": "C",
        "x": 0,
        "y": 5,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "D",
        "x": 6,
        "y": 5,
        "w": 8,
        "h": 4,
        "area": 32
      }
    ],
    "clues": {
      "B_area": 40,
      "B_w": 8,
      "C_area": 24,
      "D_area": 32
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 30
  },
  {
    "id": "level_35",
    "title": "初級 20: ステップアップ",
    "difficulty": "Medium",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 4,
        "area": 20
      },
      {
        "id": "B",
        "x": 5,
        "y": 0,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 5,
        "h": 5,
        "area": 25
      },
      {
        "id": "D",
        "x": 5,
        "y": 4,
        "w": 4,
        "h": 5,
        "area": 20
      }
    ],
    "clues": {
      "A_area": 20,
      "B_area": 16,
      "B_w": 4,
      "D_area": 20
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 25
  },
  {
    "id": "level_36",
    "title": "中級 1: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 5.5,
        "area": 66
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 8,
        "h": 10,
        "area": 80
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 18,
        "h": 4.5,
        "area": 81
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 12,
        "h": 6,
        "area": 72
      },
      {
        "id": "F",
        "x": 12,
        "y": 10,
        "w": 14,
        "h": 6,
        "area": 84
      }
    ],
    "clues": {
      "C_area": 80,
      "E_area": 72,
      "E_h": 6
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 84,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 10
      }
    ]
  },
  {
    "id": "level_37",
    "title": "中級 2: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 5.5,
        "area": 66
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "C",
        "x": 16,
        "y": 0,
        "w": 6,
        "h": 12,
        "area": 72
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 16,
        "h": 6.5,
        "area": 104
      },
      {
        "id": "E",
        "x": 0,
        "y": 12,
        "w": 12,
        "h": 6,
        "area": 72
      },
      {
        "id": "F",
        "x": 12,
        "y": 12,
        "w": 10,
        "h": 6,
        "area": 60
      }
    ],
    "clues": {
      "C_area": 72,
      "F_area": 60,
      "F_w": 10
    },
    "question": {
      "targetId": "E",
      "type": "area"
    },
    "solution": 72,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 16
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 12
      }
    ]
  },
  {
    "id": "level_38",
    "title": "中級 3: 煉瓦の段差壁",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "B",
        "x": 6.5,
        "y": 0,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "C",
        "x": 10,
        "y": 0,
        "w": 7,
        "h": 14,
        "area": 98
      },
      {
        "id": "D",
        "x": 0,
        "y": 8,
        "w": 10,
        "h": 6,
        "area": 60
      },
      {
        "id": "E",
        "x": 0,
        "y": 14,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "F",
        "x": 6.5,
        "y": 14,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "G",
        "x": 10,
        "y": 14,
        "w": 7,
        "h": 8,
        "area": 56
      }
    ],
    "clues": {
      "B_area": 28,
      "D_area": 60,
      "G_area": 56
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 52,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 10
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "E"
        ],
        "side": "left",
        "value": 22
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 17
      }
    ]
  },
  {
    "id": "level_39",
    "title": "中級 4: 煉瓦の段差壁",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3.5,
        "h": 6,
        "area": 21
      },
      {
        "id": "B",
        "x": 3.5,
        "y": 0,
        "w": 7.5,
        "h": 6,
        "area": 45
      },
      {
        "id": "C",
        "x": 11,
        "y": 0,
        "w": 5,
        "h": 10,
        "area": 50
      },
      {
        "id": "D",
        "x": 0,
        "y": 6,
        "w": 11,
        "h": 4,
        "area": 44
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "F",
        "x": 3.5,
        "y": 10,
        "w": 7.5,
        "h": 8,
        "area": 60
      },
      {
        "id": "G",
        "x": 11,
        "y": 10,
        "w": 5,
        "h": 8,
        "area": 40
      }
    ],
    "clues": {
      "C_area": 50,
      "F_area": 60,
      "G_area": 40
    },
    "question": {
      "targetId": "E",
      "type": "area"
    },
    "solution": 28,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "E"
        ],
        "side": "left",
        "value": 18
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_40",
    "title": "中級 5: 煉瓦の段差壁",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5.5,
        "h": 4,
        "area": 22
      },
      {
        "id": "B",
        "x": 5.5,
        "y": 0,
        "w": 7.5,
        "h": 4,
        "area": 30
      },
      {
        "id": "C",
        "x": 13,
        "y": 0,
        "w": 4,
        "h": 10,
        "area": 40
      },
      {
        "id": "D",
        "x": 0,
        "y": 4,
        "w": 13,
        "h": 6,
        "area": 78
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 5.5,
        "h": 8,
        "area": 44
      },
      {
        "id": "F",
        "x": 5.5,
        "y": 10,
        "w": 7.5,
        "h": 8,
        "area": 60
      },
      {
        "id": "G",
        "x": 13,
        "y": 10,
        "w": 4,
        "h": 8,
        "area": 32
      }
    ],
    "clues": {
      "C_area": 40,
      "E_area": 44,
      "G_area": 32
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 60,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 13
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "E"
        ],
        "side": "left",
        "value": 18
      }
    ]
  },
  {
    "id": "level_41",
    "title": "中級 6: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "B",
        "x": 10,
        "y": 0,
        "w": 12,
        "h": 6.5,
        "area": 78
      },
      {
        "id": "C",
        "x": 22,
        "y": 0,
        "w": 4,
        "h": 10,
        "area": 40
      },
      {
        "id": "D",
        "x": 0,
        "y": 6.5,
        "w": 22,
        "h": 3.5,
        "area": 77
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 10,
        "h": 5,
        "area": 50
      },
      {
        "id": "F",
        "x": 10,
        "y": 10,
        "w": 16,
        "h": 5,
        "area": 80
      }
    ],
    "clues": {
      "A_area": 65,
      "B_area": 78,
      "C_area": 40,
      "D_area": 77,
      "E_area": 50,
      "E_w": 10
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 80,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 10
      }
    ]
  },
  {
    "id": "level_42",
    "title": "中級 7: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 5.5,
        "area": 66
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 4,
        "h": 8,
        "area": 32
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 18,
        "h": 2.5,
        "area": 45
      },
      {
        "id": "E",
        "x": 0,
        "y": 8,
        "w": 12,
        "h": 4,
        "area": 48
      },
      {
        "id": "F",
        "x": 12,
        "y": 8,
        "w": 10,
        "h": 4,
        "area": 40
      }
    ],
    "clues": {
      "B_area": 33,
      "C_area": 32,
      "D_area": 45
    },
    "question": {
      "targetId": "A",
      "type": "w"
    },
    "solution": 12,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 22
      }
    ]
  },
  {
    "id": "level_43",
    "title": "中級 8: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 10,
        "h": 4.5,
        "area": 45
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 8,
        "h": 10,
        "area": 80
      },
      {
        "id": "D",
        "x": 0,
        "y": 4.5,
        "w": 18,
        "h": 5.5,
        "area": 99
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 8,
        "h": 5,
        "area": 40
      },
      {
        "id": "F",
        "x": 8,
        "y": 10,
        "w": 18,
        "h": 5,
        "area": 90
      }
    ],
    "clues": {
      "B_area": 45,
      "C_area": 80,
      "D_area": 99
    },
    "question": {
      "targetId": "A",
      "type": "w"
    },
    "solution": 8,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 10
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 26
      }
    ]
  },
  {
    "id": "level_44",
    "title": "中級 9: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 2.5,
        "area": 15
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 12,
        "h": 2.5,
        "area": 30
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 4,
        "h": 6,
        "area": 24
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 18,
        "h": 3.5,
        "area": 63
      },
      {
        "id": "E",
        "x": 0,
        "y": 6,
        "w": 6,
        "h": 6,
        "area": 36
      },
      {
        "id": "F",
        "x": 6,
        "y": 6,
        "w": 16,
        "h": 6,
        "area": 96
      }
    ],
    "clues": {
      "B_area": 30,
      "C_area": 24,
      "D_area": 63
    },
    "question": {
      "targetId": "A",
      "type": "w"
    },
    "solution": 6,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 22
      }
    ]
  },
  {
    "id": "level_45",
    "title": "中級 10: 合体長方形の扉",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 10,
        "h": 4.5,
        "area": 45
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 4,
        "h": 12,
        "area": 48
      },
      {
        "id": "D",
        "x": 0,
        "y": 4.5,
        "w": 18,
        "h": 7.5,
        "area": 135
      },
      {
        "id": "E",
        "x": 0,
        "y": 12,
        "w": 8,
        "h": 4,
        "area": 32
      },
      {
        "id": "F",
        "x": 8,
        "y": 12,
        "w": 14,
        "h": 4,
        "area": 56
      }
    ],
    "clues": {
      "B_area": 45,
      "C_area": 48,
      "D_area": 135
    },
    "question": {
      "targetId": "A",
      "type": "w"
    },
    "solution": 8,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 12
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 22
      }
    ]
  },
  {
    "id": "level_46",
    "title": "中級 11: 風車スパイラル",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 14,
        "h": 4.5,
        "area": 63
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 8,
        "h": 12,
        "area": 96
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "D",
        "x": 8,
        "y": 4.5,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "E",
        "x": 0,
        "y": 12,
        "w": 14,
        "h": 3,
        "area": 42
      },
      {
        "id": "F",
        "x": 14,
        "y": 12,
        "w": 8,
        "h": 3,
        "area": 24
      }
    ],
    "clues": {
      "A_area": 63,
      "C_area": 60,
      "E_area": 42,
      "F_area": 24
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 45,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 22
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "B",
          "F"
        ],
        "side": "right",
        "value": 15
      }
    ]
  },
  {
    "id": "level_47",
    "title": "中級 12: 風車スパイラル",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 3.5,
        "area": 42
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 9,
        "area": 54
      },
      {
        "id": "C",
        "x": 0,
        "y": 3.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "D",
        "x": 4,
        "y": 3.5,
        "w": 8,
        "h": 5.5,
        "area": 44
      },
      {
        "id": "E",
        "x": 0,
        "y": 9,
        "w": 12,
        "h": 5,
        "area": 60
      },
      {
        "id": "F",
        "x": 12,
        "y": 9,
        "w": 6,
        "h": 5,
        "area": 30
      }
    ],
    "clues": {
      "A_area": 42,
      "B_area": 54,
      "D_area": 44,
      "F_area": 30
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 22,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "C",
          "E"
        ],
        "side": "left",
        "value": 14
      }
    ]
  },
  {
    "id": "level_48",
    "title": "中級 13: 風車スパイラル",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 14,
        "h": 7.5,
        "area": 105
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 6,
        "h": 11,
        "area": 66
      },
      {
        "id": "C",
        "x": 0,
        "y": 7.5,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "D",
        "x": 6,
        "y": 7.5,
        "w": 8,
        "h": 3.5,
        "area": 28
      },
      {
        "id": "E",
        "x": 0,
        "y": 11,
        "w": 14,
        "h": 3,
        "area": 42
      },
      {
        "id": "F",
        "x": 14,
        "y": 11,
        "w": 6,
        "h": 3,
        "area": 18
      }
    ],
    "clues": {
      "A_area": 105,
      "D_area": 28,
      "E_area": 42,
      "F_area": 18
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 21,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "B",
          "F"
        ],
        "side": "right",
        "value": 14
      }
    ]
  },
  {
    "id": "level_49",
    "title": "中級 14: 煉瓦の段差壁",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6.5,
        "h": 4,
        "area": 26
      },
      {
        "id": "B",
        "x": 6.5,
        "y": 0,
        "w": 5.5,
        "h": 4,
        "area": 22
      },
      {
        "id": "C",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 10,
        "area": 60
      },
      {
        "id": "D",
        "x": 0,
        "y": 4,
        "w": 12,
        "h": 6,
        "area": 72
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "F",
        "x": 6.5,
        "y": 10,
        "w": 5.5,
        "h": 8,
        "area": 44
      },
      {
        "id": "G",
        "x": 12,
        "y": 10,
        "w": 6,
        "h": 8,
        "area": 48
      }
    ],
    "clues": {
      "C_area": 60,
      "D_area": 72,
      "E_area": 52,
      "F_area": 44,
      "G_area": 48
    },
    "question": {
      "targetId": "A",
      "type": "h"
    },
    "solution": 4,
    "spans": [
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 18
      }
    ]
  },
  {
    "id": "level_50",
    "title": "中級 15: 面積比の交差点",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "C",
        "x": 20,
        "y": 0,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "D",
        "x": 0,
        "y": 7.5,
        "w": 8,
        "h": 3.5,
        "area": 28
      },
      {
        "id": "E",
        "x": 8,
        "y": 7.5,
        "w": 22,
        "h": 3.5,
        "area": 77
      },
      {
        "id": "F",
        "x": 0,
        "y": 11,
        "w": 20,
        "h": 7,
        "area": 140
      },
      {
        "id": "G",
        "x": 20,
        "y": 11,
        "w": 10,
        "h": 7,
        "area": 70
      }
    ],
    "clues": {
      "B_area": 90,
      "C_area": 75,
      "D_area": 28,
      "E_area": 77
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 60,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 11
      }
    ]
  },
  {
    "id": "level_51",
    "title": "中級 16: 風車スパイラル",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 14,
        "h": 6.5,
        "area": 91
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 8,
        "h": 10,
        "area": 80
      },
      {
        "id": "C",
        "x": 0,
        "y": 6.5,
        "w": 8,
        "h": 3.5,
        "area": 28
      },
      {
        "id": "D",
        "x": 8,
        "y": 6.5,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 14,
        "h": 6,
        "area": 84
      },
      {
        "id": "F",
        "x": 14,
        "y": 10,
        "w": 8,
        "h": 6,
        "area": 48
      }
    ],
    "clues": {
      "A_area": 91,
      "C_area": 28,
      "D_area": 21,
      "E_area": 84,
      "F_area": 48
    },
    "question": {
      "targetId": "B",
      "type": "w"
    },
    "solution": 8,
    "spans": [
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "B",
          "F"
        ],
        "side": "right",
        "value": 16
      }
    ]
  },
  {
    "id": "level_52",
    "title": "中級 17: 煉瓦の段差壁",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5.5,
        "h": 4,
        "area": 22
      },
      {
        "id": "B",
        "x": 5.5,
        "y": 0,
        "w": 4.5,
        "h": 4,
        "area": 18
      },
      {
        "id": "C",
        "x": 10,
        "y": 0,
        "w": 6,
        "h": 12,
        "area": 72
      },
      {
        "id": "D",
        "x": 0,
        "y": 4,
        "w": 10,
        "h": 8,
        "area": 80
      },
      {
        "id": "E",
        "x": 0,
        "y": 12,
        "w": 5.5,
        "h": 4,
        "area": 22
      },
      {
        "id": "F",
        "x": 5.5,
        "y": 12,
        "w": 4.5,
        "h": 4,
        "area": 18
      },
      {
        "id": "G",
        "x": 10,
        "y": 12,
        "w": 6,
        "h": 4,
        "area": 24
      }
    ],
    "clues": {
      "A_area": 22,
      "B_area": 18,
      "C_area": 72,
      "D_area": 80,
      "G_area": 24
    },
    "question": {
      "targetId": "F",
      "type": "h"
    },
    "solution": 4,
    "spans": [
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_53",
    "title": "中級 18: 風車スパイラル",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 10,
        "h": 4.5,
        "area": 45
      },
      {
        "id": "B",
        "x": 10,
        "y": 0,
        "w": 6,
        "h": 10,
        "area": 60
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "D",
        "x": 6,
        "y": 4.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "E",
        "x": 0,
        "y": 10,
        "w": 10,
        "h": 5,
        "area": 50
      },
      {
        "id": "F",
        "x": 10,
        "y": 10,
        "w": 6,
        "h": 5,
        "area": 30
      }
    ],
    "clues": {
      "A_area": 45,
      "B_area": 60,
      "C_area": 33,
      "D_area": 22
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 30,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 16
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "B",
          "F"
        ],
        "side": "right",
        "value": 15
      }
    ]
  },
  {
    "id": "level_54",
    "title": "中級 19: 煉瓦の段差壁",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 2.5,
        "h": 6,
        "area": 15
      },
      {
        "id": "B",
        "x": 2.5,
        "y": 0,
        "w": 4.5,
        "h": 6,
        "area": 27
      },
      {
        "id": "C",
        "x": 7,
        "y": 0,
        "w": 4,
        "h": 14,
        "area": 56
      },
      {
        "id": "D",
        "x": 0,
        "y": 6,
        "w": 7,
        "h": 8,
        "area": 56
      },
      {
        "id": "E",
        "x": 0,
        "y": 14,
        "w": 2.5,
        "h": 6,
        "area": 15
      },
      {
        "id": "F",
        "x": 2.5,
        "y": 14,
        "w": 4.5,
        "h": 6,
        "area": 27
      },
      {
        "id": "G",
        "x": 7,
        "y": 14,
        "w": 4,
        "h": 6,
        "area": 24
      }
    ],
    "clues": {
      "A_area": 15,
      "B_area": 27,
      "C_area": 56,
      "D_area": 56,
      "F_area": 27
    },
    "question": {
      "targetId": "E",
      "type": "area"
    },
    "solution": 15,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "E"
        ],
        "side": "left",
        "value": 20
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "E",
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 11
      }
    ]
  },
  {
    "id": "level_55",
    "title": "中級 20: 風車スパイラル",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 6.5,
        "area": 78
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 8,
        "h": 12,
        "area": 96
      },
      {
        "id": "C",
        "x": 0,
        "y": 6.5,
        "w": 8,
        "h": 5.5,
        "area": 44
      },
      {
        "id": "D",
        "x": 8,
        "y": 6.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "E",
        "x": 0,
        "y": 12,
        "w": 12,
        "h": 5,
        "area": 60
      },
      {
        "id": "F",
        "x": 12,
        "y": 12,
        "w": 8,
        "h": 5,
        "area": 40
      }
    ],
    "clues": {
      "A_area": 78,
      "D_area": 22,
      "E_area": 60,
      "F_area": 40
    },
    "question": {
      "targetId": "C",
      "type": "w"
    },
    "solution": 8,
    "spans": [
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "B",
          "F"
        ],
        "side": "right",
        "value": 17
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 20
      }
    ]
  },
  {
    "id": "level_56",
    "title": "中級 21: 面積比の交差点",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 10,
        "h": 2.5,
        "area": 25
      },
      {
        "id": "B",
        "x": 10,
        "y": 0,
        "w": 12,
        "h": 2.5,
        "area": 30
      },
      {
        "id": "C",
        "x": 22,
        "y": 0,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "E",
        "x": 10,
        "y": 2.5,
        "w": 16,
        "h": 6.5,
        "area": 104
      },
      {
        "id": "F",
        "x": 0,
        "y": 9,
        "w": 22,
        "h": 7,
        "area": 154
      },
      {
        "id": "G",
        "x": 22,
        "y": 9,
        "w": 4,
        "h": 7,
        "area": 28
      }
    ],
    "clues": {
      "A_area": 25,
      "C_area": 10,
      "D_area": 65,
      "E_area": 104
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 30,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 9
      }
    ]
  },
  {
    "id": "level_57",
    "title": "中級 22: 面積比の交差点",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "C",
        "x": 10,
        "y": 0,
        "w": 10,
        "h": 5.5,
        "area": 55
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "E",
        "x": 4,
        "y": 5.5,
        "w": 16,
        "h": 2.5,
        "area": 40
      },
      {
        "id": "F",
        "x": 0,
        "y": 8,
        "w": 10,
        "h": 5,
        "area": 50
      },
      {
        "id": "G",
        "x": 10,
        "y": 8,
        "w": 10,
        "h": 5,
        "area": 50
      }
    ],
    "clues": {
      "A_area": 22,
      "B_area": 33,
      "D_area": 10,
      "E_area": 40
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 55,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 20
      }
    ]
  },
  {
    "id": "level_58",
    "title": "中級 23: 面積比の交差点",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "C",
        "x": 10,
        "y": 0,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "D",
        "x": 0,
        "y": 3.5,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "E",
        "x": 4,
        "y": 3.5,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "F",
        "x": 0,
        "y": 11,
        "w": 10,
        "h": 4,
        "area": 40
      },
      {
        "id": "G",
        "x": 10,
        "y": 11,
        "w": 4,
        "h": 4,
        "area": 16
      }
    ],
    "clues": {
      "B_area": 21,
      "D_area": 30,
      "E_area": 75
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 14,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 11
      },
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 14
      }
    ]
  },
  {
    "id": "level_59",
    "title": "中級 24: 面積比の交差点",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "C",
        "x": 16,
        "y": 0,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "D",
        "x": 0,
        "y": 7.5,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "E",
        "x": 4,
        "y": 7.5,
        "w": 16,
        "h": 2.5,
        "area": 40
      },
      {
        "id": "F",
        "x": 0,
        "y": 10,
        "w": 16,
        "h": 5,
        "area": 80
      },
      {
        "id": "G",
        "x": 16,
        "y": 10,
        "w": 4,
        "h": 5,
        "area": 20
      }
    ],
    "clues": {
      "A_area": 30,
      "B_area": 90,
      "D_area": 10,
      "E_area": 40
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 30,
    "spans": [
      {
        "id": "S3",
        "axis": "w",
        "rectIds": [
          "F",
          "G"
        ],
        "side": "bottom",
        "value": 20
      }
    ]
  },
  {
    "id": "level_60",
    "title": "中級 25: 面積比の交差点",
    "difficulty": "Hard",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 10,
        "h": 2.5,
        "area": 25
      },
      {
        "id": "C",
        "x": 14,
        "y": 0,
        "w": 12,
        "h": 2.5,
        "area": 30
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 4,
        "h": 6.5,
        "area": 26
      },
      {
        "id": "E",
        "x": 4,
        "y": 2.5,
        "w": 22,
        "h": 6.5,
        "area": 143
      },
      {
        "id": "F",
        "x": 0,
        "y": 9,
        "w": 14,
        "h": 5,
        "area": 70
      },
      {
        "id": "G",
        "x": 14,
        "y": 9,
        "w": 12,
        "h": 5,
        "area": 60
      }
    ],
    "clues": {
      "A_area": 10,
      "B_area": 25,
      "C_area": 30,
      "E_area": 143
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 26,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 26
      }
    ]
  },
  {
    "id": "level_61",
    "title": "上級 1: 非整数比の回廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 2.5,
        "area": 20
      },
      {
        "id": "C",
        "x": 0,
        "y": 2.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "D",
        "x": 4,
        "y": 2.5,
        "w": 12,
        "h": 5.5,
        "area": 66
      },
      {
        "id": "E",
        "x": 0,
        "y": 8,
        "w": 12,
        "h": 6,
        "area": 72
      },
      {
        "id": "F",
        "x": 12,
        "y": 8,
        "w": 4,
        "h": 6,
        "area": 24
      },
      {
        "id": "G",
        "x": 12,
        "y": 0,
        "w": 4,
        "h": 2.5,
        "area": 10
      }
    ],
    "clues": {
      "A_area": 10,
      "B_area": 20,
      "D_area": 66,
      "E_area": 72
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 24,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 12
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "G",
          "D",
          "F"
        ],
        "side": "right",
        "value": 14
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_62",
    "title": "上級 2: 非整数比の回廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 3.75,
        "area": 15
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 3.75,
        "area": 30
      },
      {
        "id": "C",
        "x": 0,
        "y": 3.75,
        "w": 4,
        "h": 2.25,
        "area": 9
      },
      {
        "id": "D",
        "x": 4,
        "y": 3.75,
        "w": 12,
        "h": 2.25,
        "area": 27
      },
      {
        "id": "E",
        "x": 0,
        "y": 6,
        "w": 12,
        "h": 4,
        "area": 48
      },
      {
        "id": "F",
        "x": 12,
        "y": 6,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "G",
        "x": 12,
        "y": 0,
        "w": 4,
        "h": 3.75,
        "area": 15
      }
    ],
    "clues": {
      "A_area": 15,
      "G_area": 15
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 27,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 12
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "C"
        ],
        "side": "left",
        "value": 6
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_63",
    "title": "上級 3: 非整数比の回廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "C",
        "x": 0,
        "y": 7.5,
        "w": 4,
        "h": 6.5,
        "area": 26
      },
      {
        "id": "D",
        "x": 4,
        "y": 7.5,
        "w": 18,
        "h": 6.5,
        "area": 117
      },
      {
        "id": "E",
        "x": 0,
        "y": 14,
        "w": 16,
        "h": 4,
        "area": 64
      },
      {
        "id": "F",
        "x": 16,
        "y": 14,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "G",
        "x": 16,
        "y": 0,
        "w": 6,
        "h": 7.5,
        "area": 45
      }
    ],
    "clues": {
      "B_area": 90,
      "C_area": 26,
      "D_area": 117,
      "E_area": 64,
      "F_area": 24
    },
    "question": {
      "targetId": "G",
      "type": "area"
    },
    "solution": 45,
    "spans": [
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "G",
          "D",
          "F"
        ],
        "side": "right",
        "value": 18
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 22
      }
    ]
  },
  {
    "id": "level_64",
    "title": "上級 4: ずらし煉瓦の迷廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 7.5,
        "h": 6,
        "area": 45
      },
      {
        "id": "B",
        "x": 7.5,
        "y": 0,
        "w": 2.5,
        "h": 6,
        "area": 15
      },
      {
        "id": "C",
        "x": 10,
        "y": 0,
        "w": 11,
        "h": 6,
        "area": 66
      },
      {
        "id": "D",
        "x": 0,
        "y": 6,
        "w": 10,
        "h": 8,
        "area": 80
      },
      {
        "id": "E",
        "x": 10,
        "y": 6,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "F",
        "x": 16.5,
        "y": 6,
        "w": 4.5,
        "h": 12,
        "area": 54
      },
      {
        "id": "G",
        "x": 0,
        "y": 14,
        "w": 7.5,
        "h": 4,
        "area": 30
      },
      {
        "id": "H",
        "x": 7.5,
        "y": 14,
        "w": 9,
        "h": 4,
        "area": 36
      }
    ],
    "clues": {
      "A_area": 45,
      "B_area": 15,
      "C_area": 66,
      "E_area": 52,
      "G_area": 30,
      "H_area": 36
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 54,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 10
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 14
      }
    ]
  },
  {
    "id": "level_65",
    "title": "上級 5: 四重風車の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 6.5,
        "area": 78
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 4,
        "h": 6.5,
        "area": 26
      },
      {
        "id": "C",
        "x": 16,
        "y": 0,
        "w": 8,
        "h": 9,
        "area": 72
      },
      {
        "id": "D",
        "x": 0,
        "y": 6.5,
        "w": 4,
        "h": 8.5,
        "area": 34
      },
      {
        "id": "E",
        "x": 4,
        "y": 6.5,
        "w": 8,
        "h": 2.5,
        "area": 20
      },
      {
        "id": "F",
        "x": 12,
        "y": 6.5,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "G",
        "x": 4,
        "y": 9,
        "w": 12,
        "h": 6,
        "area": 72
      },
      {
        "id": "H",
        "x": 16,
        "y": 9,
        "w": 8,
        "h": 6,
        "area": 48
      }
    ],
    "clues": {
      "B_area": 26,
      "C_area": 72,
      "D_area": 34,
      "F_area": 10,
      "G_area": 72,
      "H_area": 48
    },
    "question": {
      "targetId": "A",
      "type": "w"
    },
    "solution": 12,
    "spans": [
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "C",
          "H"
        ],
        "side": "right",
        "value": 15
      }
    ]
  },
  {
    "id": "level_66",
    "title": "上級 6: 四重風車の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "C",
        "x": 20,
        "y": 0,
        "w": 6,
        "h": 14,
        "area": 84
      },
      {
        "id": "D",
        "x": 0,
        "y": 7.5,
        "w": 8,
        "h": 13.5,
        "area": 108
      },
      {
        "id": "E",
        "x": 8,
        "y": 7.5,
        "w": 4,
        "h": 6.5,
        "area": 26
      },
      {
        "id": "F",
        "x": 12,
        "y": 7.5,
        "w": 8,
        "h": 6.5,
        "area": 52
      },
      {
        "id": "G",
        "x": 8,
        "y": 14,
        "w": 12,
        "h": 7,
        "area": 84
      },
      {
        "id": "H",
        "x": 20,
        "y": 14,
        "w": 6,
        "h": 7,
        "area": 42
      }
    ],
    "clues": {
      "B_area": 60,
      "C_area": 84,
      "D_area": 108,
      "G_area": 84,
      "H_area": 42
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 52,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "C",
          "H"
        ],
        "side": "right",
        "value": 21
      }
    ]
  },
  {
    "id": "level_67",
    "title": "上級 7: 非整数比の回廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 4.5,
        "area": 18
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "D",
        "x": 4,
        "y": 4.5,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "E",
        "x": 0,
        "y": 7,
        "w": 12,
        "h": 3,
        "area": 36
      },
      {
        "id": "F",
        "x": 12,
        "y": 7,
        "w": 6,
        "h": 3,
        "area": 18
      },
      {
        "id": "G",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 4.5,
        "area": 27
      }
    ],
    "clues": {
      "A_area": 18,
      "B_area": 36,
      "C_area": 10
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 35,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 12
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 18
      }
    ]
  },
  {
    "id": "level_68",
    "title": "上級 8: ずらし煉瓦の迷廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "B",
        "x": 6.5,
        "y": 0,
        "w": 4.5,
        "h": 8,
        "area": 36
      },
      {
        "id": "C",
        "x": 11,
        "y": 0,
        "w": 11,
        "h": 8,
        "area": 88
      },
      {
        "id": "D",
        "x": 0,
        "y": 8,
        "w": 11,
        "h": 4,
        "area": 44
      },
      {
        "id": "E",
        "x": 11,
        "y": 8,
        "w": 7.5,
        "h": 4,
        "area": 30
      },
      {
        "id": "F",
        "x": 18.5,
        "y": 8,
        "w": 3.5,
        "h": 12,
        "area": 42
      },
      {
        "id": "G",
        "x": 0,
        "y": 12,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "H",
        "x": 6.5,
        "y": 12,
        "w": 12,
        "h": 8,
        "area": 96
      }
    ],
    "clues": {
      "A_area": 52,
      "B_area": 36,
      "D_area": 44,
      "E_area": 30
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 42,
    "spans": [
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "top",
        "value": 11
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 12
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "D",
          "G"
        ],
        "side": "left",
        "value": 12
      }
    ]
  },
  {
    "id": "level_69",
    "title": "上級 9: ずらし煉瓦の迷廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "B",
        "x": 3.5,
        "y": 0,
        "w": 4.5,
        "h": 8,
        "area": 36
      },
      {
        "id": "C",
        "x": 8,
        "y": 0,
        "w": 7,
        "h": 8,
        "area": 56
      },
      {
        "id": "D",
        "x": 0,
        "y": 8,
        "w": 8,
        "h": 4,
        "area": 32
      },
      {
        "id": "E",
        "x": 8,
        "y": 8,
        "w": 2.5,
        "h": 4,
        "area": 10
      },
      {
        "id": "F",
        "x": 10.5,
        "y": 8,
        "w": 4.5,
        "h": 12,
        "area": 54
      },
      {
        "id": "G",
        "x": 0,
        "y": 12,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "H",
        "x": 3.5,
        "y": 12,
        "w": 7,
        "h": 8,
        "area": 56
      }
    ],
    "clues": {
      "E_area": 10,
      "F_area": 54
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 32,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 8
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "top",
        "value": 7
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "D",
          "G"
        ],
        "side": "left",
        "value": 12
      }
    ]
  },
  {
    "id": "level_70",
    "title": "上級 10: ずらし煉瓦の迷廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5.5,
        "h": 4,
        "area": 22
      },
      {
        "id": "B",
        "x": 5.5,
        "y": 0,
        "w": 4.5,
        "h": 4,
        "area": 18
      },
      {
        "id": "C",
        "x": 10,
        "y": 0,
        "w": 11,
        "h": 4,
        "area": 44
      },
      {
        "id": "D",
        "x": 0,
        "y": 4,
        "w": 10,
        "h": 8,
        "area": 80
      },
      {
        "id": "E",
        "x": 10,
        "y": 4,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "F",
        "x": 13.5,
        "y": 4,
        "w": 7.5,
        "h": 14,
        "area": 105
      },
      {
        "id": "G",
        "x": 0,
        "y": 12,
        "w": 5.5,
        "h": 6,
        "area": 33
      },
      {
        "id": "H",
        "x": 5.5,
        "y": 12,
        "w": 8,
        "h": 6,
        "area": 48
      }
    ],
    "clues": {
      "E_area": 28,
      "F_area": 105
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 80,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 10
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "top",
        "value": 11
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "D",
          "G"
        ],
        "side": "left",
        "value": 14
      }
    ]
  },
  {
    "id": "level_71",
    "title": "上級 11: 二段交差の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 10,
        "h": 3.5,
        "area": 35
      },
      {
        "id": "C",
        "x": 14,
        "y": 0,
        "w": 6,
        "h": 11,
        "area": 66
      },
      {
        "id": "D",
        "x": 0,
        "y": 3.5,
        "w": 4,
        "h": 13,
        "area": 52
      },
      {
        "id": "E",
        "x": 4,
        "y": 3.5,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "F",
        "x": 4,
        "y": 11,
        "w": 16,
        "h": 5.5,
        "area": 88
      },
      {
        "id": "G",
        "x": 0,
        "y": 16.5,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "H",
        "x": 14,
        "y": 16.5,
        "w": 6,
        "h": 2.5,
        "area": 15
      }
    ],
    "clues": {
      "A_area": 14,
      "F_area": 88,
      "G_area": 35,
      "H_area": 15
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 35,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 14
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "F",
          "H"
        ],
        "side": "right",
        "value": 8
      }
    ]
  },
  {
    "id": "level_72",
    "title": "上級 12: 二段交差の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 2.5,
        "area": 15
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 10,
        "h": 2.5,
        "area": 25
      },
      {
        "id": "C",
        "x": 16,
        "y": 0,
        "w": 4,
        "h": 9,
        "area": 36
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 6,
        "h": 12,
        "area": 72
      },
      {
        "id": "E",
        "x": 6,
        "y": 2.5,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "F",
        "x": 6,
        "y": 9,
        "w": 14,
        "h": 5.5,
        "area": 77
      },
      {
        "id": "G",
        "x": 0,
        "y": 14.5,
        "w": 16,
        "h": 3.5,
        "area": 56
      },
      {
        "id": "H",
        "x": 16,
        "y": 14.5,
        "w": 4,
        "h": 3.5,
        "area": 14
      }
    ],
    "clues": {
      "A_area": 15,
      "D_area": 72,
      "E_area": 65,
      "F_area": 77,
      "G_area": 56,
      "H_area": 14
    },
    "question": {
      "targetId": "B",
      "type": "area"
    },
    "solution": 25,
    "spans": [
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "G"
        ],
        "side": "left",
        "value": 18
      }
    ]
  },
  {
    "id": "level_73",
    "title": "上級 13: 二段交差の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 4.5,
        "area": 18
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "C",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 11,
        "area": 66
      },
      {
        "id": "D",
        "x": 0,
        "y": 4.5,
        "w": 4,
        "h": 11,
        "area": 44
      },
      {
        "id": "E",
        "x": 4,
        "y": 4.5,
        "w": 8,
        "h": 6.5,
        "area": 52
      },
      {
        "id": "F",
        "x": 4,
        "y": 11,
        "w": 14,
        "h": 4.5,
        "area": 63
      },
      {
        "id": "G",
        "x": 0,
        "y": 15.5,
        "w": 12,
        "h": 5.5,
        "area": 66
      },
      {
        "id": "H",
        "x": 12,
        "y": 15.5,
        "w": 6,
        "h": 5.5,
        "area": 33
      }
    ],
    "clues": {
      "A_area": 18,
      "B_area": 36,
      "C_area": 66,
      "D_area": 44,
      "E_area": 52,
      "G_area": 66
    },
    "question": {
      "targetId": "H",
      "type": "area"
    },
    "solution": 33,
    "spans": [
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "F",
          "H"
        ],
        "side": "right",
        "value": 10
      }
    ]
  },
  {
    "id": "level_74",
    "title": "上級 14: 非整数比の回廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 4,
        "h": 4.5,
        "area": 18
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 8,
        "h": 2.5,
        "area": 20
      },
      {
        "id": "D",
        "x": 8,
        "y": 4.5,
        "w": 12,
        "h": 2.5,
        "area": 30
      },
      {
        "id": "E",
        "x": 0,
        "y": 7,
        "w": 12,
        "h": 4,
        "area": 48
      },
      {
        "id": "F",
        "x": 12,
        "y": 7,
        "w": 8,
        "h": 4,
        "area": 32
      },
      {
        "id": "G",
        "x": 12,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      }
    ],
    "clues": {
      "B_area": 18,
      "C_area": 20,
      "D_area": 30
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 36,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 12
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "G",
          "D",
          "F"
        ],
        "side": "right",
        "value": 11
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "bottom",
        "value": 20
      }
    ]
  },
  {
    "id": "level_75",
    "title": "上級 15: 四重風車の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 6,
        "h": 2.5,
        "area": 15
      },
      {
        "id": "C",
        "x": 20,
        "y": 0,
        "w": 4,
        "h": 10,
        "area": 40
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 6,
        "h": 12.5,
        "area": 75
      },
      {
        "id": "E",
        "x": 6,
        "y": 2.5,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "F",
        "x": 14,
        "y": 2.5,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "G",
        "x": 6,
        "y": 10,
        "w": 14,
        "h": 5,
        "area": 70
      },
      {
        "id": "H",
        "x": 20,
        "y": 10,
        "w": 4,
        "h": 5,
        "area": 20
      }
    ],
    "clues": {
      "A_area": 35,
      "B_area": 15,
      "D_area": 75,
      "E_area": 60
    },
    "question": {
      "targetId": "C",
      "type": "h"
    },
    "solution": 10,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "C",
          "H"
        ],
        "side": "right",
        "value": 15
      }
    ]
  },
  {
    "id": "level_76",
    "title": "上級 16: 二段交差の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 6,
        "h": 10,
        "area": 60
      },
      {
        "id": "D",
        "x": 0,
        "y": 7.5,
        "w": 8,
        "h": 8,
        "area": 64
      },
      {
        "id": "E",
        "x": 8,
        "y": 7.5,
        "w": 10,
        "h": 2.5,
        "area": 25
      },
      {
        "id": "F",
        "x": 8,
        "y": 10,
        "w": 16,
        "h": 5.5,
        "area": 88
      },
      {
        "id": "G",
        "x": 0,
        "y": 15.5,
        "w": 18,
        "h": 3.5,
        "area": 63
      },
      {
        "id": "H",
        "x": 18,
        "y": 15.5,
        "w": 6,
        "h": 3.5,
        "area": 21
      }
    ],
    "clues": {
      "A_area": 60,
      "B_area": 75,
      "C_area": 60,
      "D_area": 64,
      "E_area": 25,
      "H_area": 21
    },
    "question": {
      "targetId": "G",
      "type": "area"
    },
    "solution": 63,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "G"
        ],
        "side": "left",
        "value": 19
      }
    ]
  },
  {
    "id": "level_77",
    "title": "上級 17: 四重風車の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 14,
        "h": 5.5,
        "area": 77
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 8,
        "h": 5.5,
        "area": 44
      },
      {
        "id": "C",
        "x": 22,
        "y": 0,
        "w": 6,
        "h": 10,
        "area": 60
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 8,
        "h": 11.5,
        "area": 92
      },
      {
        "id": "E",
        "x": 8,
        "y": 5.5,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "F",
        "x": 14,
        "y": 5.5,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "G",
        "x": 8,
        "y": 10,
        "w": 14,
        "h": 7,
        "area": 98
      },
      {
        "id": "H",
        "x": 22,
        "y": 10,
        "w": 6,
        "h": 7,
        "area": 42
      }
    ],
    "clues": {
      "A_area": 77,
      "B_area": 44,
      "E_area": 27,
      "F_area": 36,
      "G_area": 98
    },
    "question": {
      "targetId": "H",
      "type": "area"
    },
    "solution": 42,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 17
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "D",
          "G",
          "H"
        ],
        "side": "bottom",
        "value": 28
      }
    ]
  },
  {
    "id": "level_78",
    "title": "上級 18: 四重風車の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 6.5,
        "area": 78
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 6.5,
        "area": 39
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 4,
        "h": 14,
        "area": 56
      },
      {
        "id": "D",
        "x": 0,
        "y": 6.5,
        "w": 4,
        "h": 14.5,
        "area": 58
      },
      {
        "id": "E",
        "x": 4,
        "y": 6.5,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "F",
        "x": 12,
        "y": 6.5,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "G",
        "x": 4,
        "y": 14,
        "w": 14,
        "h": 7,
        "area": 98
      },
      {
        "id": "H",
        "x": 18,
        "y": 14,
        "w": 4,
        "h": 7,
        "area": 28
      }
    ],
    "clues": {
      "B_area": 39,
      "C_area": 56,
      "E_area": 60,
      "F_area": 45,
      "H_area": 28
    },
    "question": {
      "targetId": "G",
      "type": "area"
    },
    "solution": 98
  },
  {
    "id": "level_79",
    "title": "上級 19: 二段交差の要塞",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 10,
        "h": 2.5,
        "area": 25
      },
      {
        "id": "C",
        "x": 14,
        "y": 0,
        "w": 8,
        "h": 8,
        "area": 64
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 4,
        "h": 9,
        "area": 36
      },
      {
        "id": "E",
        "x": 4,
        "y": 2.5,
        "w": 10,
        "h": 5.5,
        "area": 55
      },
      {
        "id": "F",
        "x": 4,
        "y": 8,
        "w": 18,
        "h": 3.5,
        "area": 63
      },
      {
        "id": "G",
        "x": 0,
        "y": 11.5,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "H",
        "x": 14,
        "y": 11.5,
        "w": 8,
        "h": 2.5,
        "area": 20
      }
    ],
    "clues": {
      "A_area": 10,
      "B_area": 25,
      "C_area": 64,
      "E_area": 55,
      "F_area": 63,
      "G_area": 35,
      "H_area": 20
    },
    "question": {
      "targetId": "D",
      "type": "h"
    },
    "solution": 9,
    "spans": [
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "F",
          "H"
        ],
        "side": "right",
        "value": 6
      }
    ]
  },
  {
    "id": "level_80",
    "title": "上級 20: ずらし煉瓦の迷廊",
    "difficulty": "Expert",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 5.5,
        "h": 6,
        "area": 33
      },
      {
        "id": "B",
        "x": 5.5,
        "y": 0,
        "w": 2.5,
        "h": 6,
        "area": 15
      },
      {
        "id": "C",
        "x": 8,
        "y": 0,
        "w": 11,
        "h": 6,
        "area": 66
      },
      {
        "id": "D",
        "x": 0,
        "y": 6,
        "w": 8,
        "h": 8,
        "area": 64
      },
      {
        "id": "E",
        "x": 8,
        "y": 6,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "F",
        "x": 14.5,
        "y": 6,
        "w": 4.5,
        "h": 12,
        "area": 54
      },
      {
        "id": "G",
        "x": 0,
        "y": 14,
        "w": 5.5,
        "h": 4,
        "area": 22
      },
      {
        "id": "H",
        "x": 5.5,
        "y": 14,
        "w": 9,
        "h": 4,
        "area": 36
      }
    ],
    "clues": {
      "A_area": 33,
      "B_area": 15,
      "F_area": 54,
      "H_area": 36
    },
    "question": {
      "targetId": "G",
      "type": "area"
    },
    "solution": 22,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 8
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "E",
          "F"
        ],
        "side": "top",
        "value": 11
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D"
        ],
        "side": "left",
        "value": 14
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "D",
          "G"
        ],
        "side": "left",
        "value": 12
      }
    ]
  },
  {
    "id": "level_81",
    "title": "達人 1: 中空回廊の迷宮 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 8,
        "h": 13,
        "area": 104
      },
      {
        "id": "D",
        "x": 0,
        "y": 7.5,
        "w": 8,
        "h": 9,
        "area": 72
      },
      {
        "id": "E",
        "x": 12,
        "y": 7.5,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "F",
        "x": 8,
        "y": 13,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "G",
        "x": 12,
        "y": 13,
        "w": 14,
        "h": 3.5,
        "area": 49
      },
      {
        "id": "H",
        "x": 0,
        "y": 16.5,
        "w": 12,
        "h": 5.5,
        "area": 66
      },
      {
        "id": "I",
        "x": 12,
        "y": 16.5,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "J",
        "x": 18,
        "y": 16.5,
        "w": 8,
        "h": 5.5,
        "area": 44
      }
    ],
    "clues": {
      "A_area": 60,
      "E_area": 33,
      "F_area": 14,
      "I_area": 33,
      "J_area": 44
    },
    "question": {
      "targetId": "B",
      "type": "w"
    },
    "solution": 10,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 26
      },
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "H"
        ],
        "side": "left",
        "value": 22
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "G",
          "J"
        ],
        "side": "right",
        "value": 9
      },
      {
        "id": "S5",
        "axis": "w",
        "rectIds": [
          "H",
          "I"
        ],
        "side": "bottom",
        "value": 18
      }
    ]
  },
  {
    "id": "level_82",
    "title": "達人 2: 二重L字の交差回廊 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 2.25,
        "area": 9
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 2.25,
        "area": 18
      },
      {
        "id": "C",
        "x": 0,
        "y": 2.25,
        "w": 4,
        "h": 10.75,
        "area": 43
      },
      {
        "id": "D",
        "x": 4,
        "y": 2.25,
        "w": 12,
        "h": 5.75,
        "area": 69
      },
      {
        "id": "E",
        "x": 16,
        "y": 2.25,
        "w": 8,
        "h": 5.75,
        "area": 46
      },
      {
        "id": "F",
        "x": 4,
        "y": 8,
        "w": 8,
        "h": 5,
        "area": 40
      },
      {
        "id": "G",
        "x": 12,
        "y": 8,
        "w": 4,
        "h": 11,
        "area": 44
      },
      {
        "id": "H",
        "x": 16,
        "y": 8,
        "w": 8,
        "h": 5,
        "area": 40
      },
      {
        "id": "I",
        "x": 0,
        "y": 13,
        "w": 12,
        "h": 6,
        "area": 72
      },
      {
        "id": "J",
        "x": 16,
        "y": 13,
        "w": 8,
        "h": 6,
        "area": 48
      }
    ],
    "clues": {
      "A_area": 9,
      "B_area": 18,
      "C_area": 43,
      "D_area": 69,
      "E_area": 46,
      "F_area": 40,
      "G_area": 44,
      "H_area": 40
    },
    "question": {
      "targetId": "J",
      "type": "area"
    },
    "solution": 48,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 12
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "D",
          "E"
        ],
        "side": "top",
        "value": 20
      }
    ]
  },
  {
    "id": "level_83",
    "title": "達人 3: 王冠の迷宮 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "C",
        "x": 26,
        "y": 0,
        "w": 4,
        "h": 13,
        "area": 52
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 14,
        "h": 7.5,
        "area": 105
      },
      {
        "id": "E",
        "x": 14,
        "y": 5.5,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "F",
        "x": 0,
        "y": 13,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "G",
        "x": 6,
        "y": 13,
        "w": 12,
        "h": 3.5,
        "area": 42
      },
      {
        "id": "H",
        "x": 18,
        "y": 13,
        "w": 8,
        "h": 9,
        "area": 72
      },
      {
        "id": "I",
        "x": 26,
        "y": 13,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "J",
        "x": 6,
        "y": 16.5,
        "w": 8,
        "h": 5.5,
        "area": 44
      },
      {
        "id": "K",
        "x": 14,
        "y": 16.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      }
    ],
    "clues": {
      "G_area": 42,
      "H_area": 72,
      "I_w": 4,
      "J_area": 44,
      "K_area": 22
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 21,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "D",
          "E",
          "C"
        ],
        "side": "top",
        "value": 30
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "J",
          "K",
          "H"
        ],
        "side": "bottom",
        "value": 20
      }
    ]
  },
  {
    "id": "level_84",
    "title": "達人 4: 王冠の迷宮 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "B",
        "x": 10,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "C",
        "x": 22,
        "y": 0,
        "w": 8,
        "h": 7,
        "area": 56
      },
      {
        "id": "D",
        "x": 0,
        "y": 4.5,
        "w": 10,
        "h": 2.5,
        "area": 25
      },
      {
        "id": "E",
        "x": 10,
        "y": 4.5,
        "w": 12,
        "h": 2.5,
        "area": 30
      },
      {
        "id": "F",
        "x": 0,
        "y": 7,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "G",
        "x": 6,
        "y": 7,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "H",
        "x": 18,
        "y": 7,
        "w": 4,
        "h": 11,
        "area": 44
      },
      {
        "id": "I",
        "x": 22,
        "y": 7,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "J",
        "x": 6,
        "y": 14.5,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "K",
        "x": 10,
        "y": 14.5,
        "w": 8,
        "h": 3.5,
        "area": 28
      }
    ],
    "clues": {
      "C_w": 8,
      "G_area": 90,
      "H_area": 44,
      "J_area": 14,
      "K_area": 28
    },
    "question": {
      "targetId": "F",
      "type": "area"
    },
    "solution": 45,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "D",
          "E",
          "C"
        ],
        "side": "top",
        "value": 30
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "J",
          "K",
          "H"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_85",
    "title": "達人 5: 双塔の架け橋 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 3.5,
        "area": 28
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "C",
        "x": 0,
        "y": 3.5,
        "w": 14,
        "h": 7.5,
        "area": 105
      },
      {
        "id": "D",
        "x": 18,
        "y": 0,
        "w": 6,
        "h": 11,
        "area": 66
      },
      {
        "id": "E",
        "x": 24,
        "y": 0,
        "w": 10,
        "h": 3.5,
        "area": 35
      },
      {
        "id": "F",
        "x": 24,
        "y": 3.5,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "G",
        "x": 0,
        "y": 11,
        "w": 8,
        "h": 6.5,
        "area": 52
      },
      {
        "id": "H",
        "x": 8,
        "y": 11,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "I",
        "x": 18,
        "y": 11,
        "w": 16,
        "h": 6.5,
        "area": 104
      },
      {
        "id": "J",
        "x": 8,
        "y": 17.5,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "K",
        "x": 18,
        "y": 17.5,
        "w": 6,
        "h": 7.5,
        "area": 45
      }
    ],
    "clues": {
      "B_area": 21,
      "B_w": 6,
      "I_area": 104,
      "J_area": 75,
      "K_area": 45
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 28,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 14
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "D",
          "E"
        ],
        "side": "top",
        "value": 16
      },
      {
        "id": "S6",
        "axis": "w",
        "rectIds": [
          "J",
          "K"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_86",
    "title": "達人 6: 段差連鎖の迷宮 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 5.5,
        "area": 44
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 4,
        "h": 13,
        "area": 52
      },
      {
        "id": "C",
        "x": 16,
        "y": 0,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "D",
        "x": 0,
        "y": 5.5,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "E",
        "x": 16,
        "y": 5.5,
        "w": 6,
        "h": 13,
        "area": 78
      },
      {
        "id": "F",
        "x": 0,
        "y": 13,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "G",
        "x": 4,
        "y": 13,
        "w": 8,
        "h": 9,
        "area": 72
      },
      {
        "id": "H",
        "x": 12,
        "y": 13,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "I",
        "x": 0,
        "y": 18.5,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "J",
        "x": 12,
        "y": 18.5,
        "w": 4,
        "h": 3.5,
        "area": 14
      }
    ],
    "clues": {
      "A_area": 44,
      "B_area": 52,
      "D_area": 90,
      "E_area": 78,
      "F_area": 22,
      "G_area": 72,
      "H_area": 22,
      "I_area": 14,
      "J_area": 14
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 33,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 18
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "I",
          "G",
          "J"
        ],
        "side": "bottom",
        "value": 16
      }
    ]
  },
  {
    "id": "level_87",
    "title": "達人 7: 二重L字の交差回廊 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 4.5,
        "area": 54
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 12,
        "h": 11.5,
        "area": 138
      },
      {
        "id": "D",
        "x": 12,
        "y": 4.5,
        "w": 16,
        "h": 7.5,
        "area": 120
      },
      {
        "id": "E",
        "x": 28,
        "y": 4.5,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "F",
        "x": 12,
        "y": 12,
        "w": 8,
        "h": 4,
        "area": 32
      },
      {
        "id": "G",
        "x": 20,
        "y": 12,
        "w": 8,
        "h": 7,
        "area": 56
      },
      {
        "id": "H",
        "x": 28,
        "y": 12,
        "w": 4,
        "h": 4,
        "area": 16
      },
      {
        "id": "I",
        "x": 0,
        "y": 16,
        "w": 20,
        "h": 3,
        "area": 60
      },
      {
        "id": "J",
        "x": 28,
        "y": 16,
        "w": 4,
        "h": 3,
        "area": 12
      }
    ],
    "clues": {
      "A_area": 54,
      "D_area": 120,
      "E_area": 30,
      "H_area": 16
    },
    "question": {
      "targetId": "J",
      "type": "area"
    },
    "solution": 12,
    "spans": [
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "D",
          "E"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "C",
          "I"
        ],
        "side": "left",
        "value": 19
      },
      {
        "id": "S5",
        "axis": "w",
        "rectIds": [
          "I",
          "G",
          "J"
        ],
        "side": "bottom",
        "value": 32
      }
    ]
  },
  {
    "id": "level_88",
    "title": "達人 8: ズレ十字の迷宮 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 8,
        "y": 0,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "B",
        "x": 14,
        "y": 0,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "C",
        "x": 0,
        "y": 7.5,
        "w": 14,
        "h": 6.5,
        "area": 91
      },
      {
        "id": "D",
        "x": 14,
        "y": 7.5,
        "w": 4,
        "h": 10,
        "area": 40
      },
      {
        "id": "E",
        "x": 18,
        "y": 7.5,
        "w": 6,
        "h": 6.5,
        "area": 39
      },
      {
        "id": "F",
        "x": 0,
        "y": 14,
        "w": 8,
        "h": 3.5,
        "area": 28
      },
      {
        "id": "G",
        "x": 8,
        "y": 14,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "H",
        "x": 18,
        "y": 14,
        "w": 6,
        "h": 3.5,
        "area": 21
      },
      {
        "id": "I",
        "x": 8,
        "y": 17.5,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "J",
        "x": 18,
        "y": 17.5,
        "w": 6,
        "h": 6.5,
        "area": 39
      }
    ],
    "clues": {
      "B_area": 30,
      "D_area": 40,
      "E_area": 39,
      "G_area": 21,
      "H_area": 21,
      "I_area": 65,
      "J_area": 39
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 45,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 10
      },
      {
        "id": "S6",
        "axis": "h",
        "rectIds": [
          "A",
          "C"
        ],
        "side": "left",
        "value": 14
      }
    ]
  },
  {
    "id": "level_89",
    "title": "達人 9: 幾何学極致の迷宮 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 12,
        "h": 3.5,
        "area": 42
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "C",
        "x": 16,
        "y": 0,
        "w": 4,
        "h": 10,
        "area": 40
      },
      {
        "id": "D",
        "x": 0,
        "y": 3.5,
        "w": 12,
        "h": 13,
        "area": 156
      },
      {
        "id": "E",
        "x": 12,
        "y": 3.5,
        "w": 4,
        "h": 6.5,
        "area": 26
      },
      {
        "id": "F",
        "x": 20,
        "y": 3.5,
        "w": 6,
        "h": 6.5,
        "area": 39
      },
      {
        "id": "G",
        "x": 16,
        "y": 10,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "H",
        "x": 0,
        "y": 16.5,
        "w": 16,
        "h": 5.5,
        "area": 88
      },
      {
        "id": "I",
        "x": 16,
        "y": 16.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "J",
        "x": 20,
        "y": 16.5,
        "w": 6,
        "h": 5.5,
        "area": 33
      }
    ],
    "clues": {
      "A_area": 42,
      "B_area": 14,
      "D_area": 156,
      "G_area": 65
    },
    "question": {
      "targetId": "E",
      "type": "area"
    },
    "solution": 26,
    "spans": [
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "H",
          "I",
          "J"
        ],
        "side": "bottom",
        "value": 26
      },
      {
        "id": "S5",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 16
      }
    ]
  },
  {
    "id": "level_90",
    "title": "達人 10: 風車欠けの要塞 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 11,
        "h": 4,
        "area": 44
      },
      {
        "id": "B",
        "x": 11,
        "y": 0,
        "w": 2.5,
        "h": 12,
        "area": 30
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 6.5,
        "h": 14,
        "area": 91
      },
      {
        "id": "D",
        "x": 6.5,
        "y": 4,
        "w": 4.5,
        "h": 8,
        "area": 36
      },
      {
        "id": "E",
        "x": 13.5,
        "y": 4,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "F",
        "x": 6.5,
        "y": 12,
        "w": 7,
        "h": 6,
        "area": 42
      },
      {
        "id": "G",
        "x": 13.5,
        "y": 12,
        "w": 6.5,
        "h": 14,
        "area": 91
      },
      {
        "id": "H",
        "x": 6.5,
        "y": 18,
        "w": 4.5,
        "h": 8,
        "area": 36
      },
      {
        "id": "I",
        "x": 11,
        "y": 18,
        "w": 2.5,
        "h": 8,
        "area": 20
      }
    ],
    "clues": {
      "B_area": 30,
      "C_area": 91,
      "D_area": 36,
      "E_area": 52,
      "F_area": 42,
      "G_area": 91,
      "H_area": 36,
      "I_area": 20
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 44,
    "spans": [
      {
        "id": "S2",
        "axis": "h",
        "rectIds": [
          "A",
          "C"
        ],
        "side": "left",
        "value": 18
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "E",
          "G"
        ],
        "side": "right",
        "value": 22
      }
    ]
  },
  {
    "id": "level_91",
    "title": "達人 11: 階段カスケード極 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 12,
        "h": 7.5,
        "area": 90
      },
      {
        "id": "C",
        "x": 0,
        "y": 7.5,
        "w": 12,
        "h": 4.5,
        "area": 54
      },
      {
        "id": "D",
        "x": 12,
        "y": 7.5,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "E",
        "x": 20,
        "y": 7.5,
        "w": 6,
        "h": 12,
        "area": 72
      },
      {
        "id": "F",
        "x": 8,
        "y": 12,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "G",
        "x": 12,
        "y": 12,
        "w": 8,
        "h": 12,
        "area": 96
      },
      {
        "id": "H",
        "x": 8,
        "y": 19.5,
        "w": 4,
        "h": 4.5,
        "area": 18
      },
      {
        "id": "I",
        "x": 20,
        "y": 19.5,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "J",
        "x": 0,
        "y": 12,
        "w": 8,
        "h": 7.5,
        "area": 60
      }
    ],
    "clues": {
      "C_area": 54,
      "D_area": 36,
      "F_area": 30,
      "G_area": 96,
      "H_area": 18,
      "I_area": 27
    },
    "question": {
      "targetId": "E",
      "type": "area"
    },
    "solution": 72,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "H",
          "G",
          "I"
        ],
        "side": "bottom",
        "value": 18
      }
    ]
  },
  {
    "id": "level_92",
    "title": "達人 12: 段差連鎖の迷宮 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 4,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 8,
        "area": 48
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 8,
        "h": 4.5,
        "area": 36
      },
      {
        "id": "D",
        "x": 0,
        "y": 4.5,
        "w": 12,
        "h": 3.5,
        "area": 42
      },
      {
        "id": "E",
        "x": 18,
        "y": 4.5,
        "w": 8,
        "h": 11,
        "area": 88
      },
      {
        "id": "F",
        "x": 0,
        "y": 8,
        "w": 4,
        "h": 7.5,
        "area": 30
      },
      {
        "id": "G",
        "x": 4,
        "y": 8,
        "w": 8,
        "h": 10,
        "area": 80
      },
      {
        "id": "H",
        "x": 12,
        "y": 8,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "I",
        "x": 0,
        "y": 15.5,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "J",
        "x": 12,
        "y": 15.5,
        "w": 6,
        "h": 2.5,
        "area": 15
      }
    ],
    "clues": {
      "A_area": 36,
      "B_area": 48,
      "D_area": 42,
      "E_area": 88,
      "H_area": 45,
      "J_area": 15
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 36,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 22
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "I",
          "G",
          "J"
        ],
        "side": "bottom",
        "value": 18
      },
      {
        "id": "S5",
        "axis": "h",
        "rectIds": [
          "F",
          "I"
        ],
        "side": "left",
        "value": 10
      }
    ]
  },
  {
    "id": "level_93",
    "title": "達人 13: 幾何学極致の迷宮 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 8,
        "h": 3.5,
        "area": 28
      },
      {
        "id": "B",
        "x": 8,
        "y": 0,
        "w": 12,
        "h": 3.5,
        "area": 42
      },
      {
        "id": "C",
        "x": 20,
        "y": 0,
        "w": 6,
        "h": 6,
        "area": 36
      },
      {
        "id": "D",
        "x": 0,
        "y": 3.5,
        "w": 8,
        "h": 6,
        "area": 48
      },
      {
        "id": "E",
        "x": 8,
        "y": 3.5,
        "w": 12,
        "h": 2.5,
        "area": 30
      },
      {
        "id": "F",
        "x": 26,
        "y": 3.5,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "G",
        "x": 20,
        "y": 6,
        "w": 10,
        "h": 3.5,
        "area": 35
      },
      {
        "id": "H",
        "x": 0,
        "y": 9.5,
        "w": 20,
        "h": 5.5,
        "area": 110
      },
      {
        "id": "I",
        "x": 20,
        "y": 9.5,
        "w": 6,
        "h": 5.5,
        "area": 33
      },
      {
        "id": "J",
        "x": 26,
        "y": 9.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      }
    ],
    "clues": {
      "A_area": 28,
      "B_area": 42,
      "D_area": 48,
      "G_area": 35,
      "H_area": 110,
      "I_area": 33,
      "J_area": 22
    },
    "question": {
      "targetId": "E",
      "type": "area"
    },
    "solution": 30
  },
  {
    "id": "level_94",
    "title": "達人 14: 階段カスケード極 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 2.5,
        "area": 15
      },
      {
        "id": "B",
        "x": 6,
        "y": 0,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "C",
        "x": 0,
        "y": 2.5,
        "w": 14,
        "h": 6.5,
        "area": 91
      },
      {
        "id": "D",
        "x": 14,
        "y": 2.5,
        "w": 6,
        "h": 6.5,
        "area": 39
      },
      {
        "id": "E",
        "x": 20,
        "y": 2.5,
        "w": 4,
        "h": 13,
        "area": 52
      },
      {
        "id": "F",
        "x": 6,
        "y": 9,
        "w": 8,
        "h": 6.5,
        "area": 52
      },
      {
        "id": "G",
        "x": 14,
        "y": 9,
        "w": 6,
        "h": 12,
        "area": 72
      },
      {
        "id": "H",
        "x": 6,
        "y": 15.5,
        "w": 8,
        "h": 5.5,
        "area": 44
      },
      {
        "id": "I",
        "x": 20,
        "y": 15.5,
        "w": 4,
        "h": 5.5,
        "area": 22
      },
      {
        "id": "J",
        "x": 0,
        "y": 9,
        "w": 6,
        "h": 6.5,
        "area": 39
      }
    ],
    "clues": {
      "C_area": 91,
      "D_area": 39,
      "F_area": 52,
      "G_area": 72,
      "H_area": 44,
      "I_area": 22
    },
    "question": {
      "targetId": "E",
      "type": "h"
    },
    "solution": 13,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 20
      },
      {
        "id": "S4",
        "axis": "w",
        "rectIds": [
          "H",
          "G",
          "I"
        ],
        "side": "bottom",
        "value": 18
      }
    ]
  },
  {
    "id": "level_95",
    "title": "達人 15: 風車欠けの要塞 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 9,
        "h": 4,
        "area": 36
      },
      {
        "id": "B",
        "x": 9,
        "y": 0,
        "w": 2.5,
        "h": 10,
        "area": 25
      },
      {
        "id": "C",
        "x": 0,
        "y": 4,
        "w": 5.5,
        "h": 10,
        "area": 55
      },
      {
        "id": "D",
        "x": 5.5,
        "y": 4,
        "w": 3.5,
        "h": 6,
        "area": 21
      },
      {
        "id": "E",
        "x": 11.5,
        "y": 4,
        "w": 6.5,
        "h": 6,
        "area": 39
      },
      {
        "id": "F",
        "x": 5.5,
        "y": 10,
        "w": 6,
        "h": 4,
        "area": 24
      },
      {
        "id": "G",
        "x": 11.5,
        "y": 10,
        "w": 6.5,
        "h": 12,
        "area": 78
      },
      {
        "id": "H",
        "x": 5.5,
        "y": 14,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "I",
        "x": 9,
        "y": 14,
        "w": 2.5,
        "h": 8,
        "area": 20
      }
    ],
    "clues": {
      "E_area": 39,
      "E_h": 6,
      "F_area": 24,
      "H_area": 28,
      "I_area": 20
    },
    "question": {
      "targetId": "G",
      "type": "area"
    },
    "solution": 78,
    "spans": [
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "E",
          "G"
        ],
        "side": "right",
        "value": 18
      }
    ]
  },
  {
    "id": "level_96",
    "title": "達人 16: ズレ十字の迷宮 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 8,
        "y": 0,
        "w": 4,
        "h": 4.5,
        "area": 18
      },
      {
        "id": "B",
        "x": 12,
        "y": 0,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 12,
        "h": 3.5,
        "area": 42
      },
      {
        "id": "D",
        "x": 12,
        "y": 4.5,
        "w": 6,
        "h": 6,
        "area": 36
      },
      {
        "id": "E",
        "x": 18,
        "y": 4.5,
        "w": 4,
        "h": 3.5,
        "area": 14
      },
      {
        "id": "F",
        "x": 0,
        "y": 8,
        "w": 8,
        "h": 2.5,
        "area": 20
      },
      {
        "id": "G",
        "x": 8,
        "y": 8,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "H",
        "x": 18,
        "y": 8,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "I",
        "x": 8,
        "y": 10.5,
        "w": 10,
        "h": 6.5,
        "area": 65
      },
      {
        "id": "J",
        "x": 18,
        "y": 10.5,
        "w": 4,
        "h": 6.5,
        "area": 26
      }
    ],
    "clues": {
      "A_area": 18,
      "F_area": 20
    },
    "question": {
      "targetId": "D",
      "type": "area"
    },
    "solution": 36,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 10
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "C",
          "D",
          "E"
        ],
        "side": "top",
        "value": 22
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "C",
          "F"
        ],
        "side": "left",
        "value": 6
      },
      {
        "id": "S5",
        "axis": "w",
        "rectIds": [
          "I",
          "J"
        ],
        "side": "bottom",
        "value": 14
      },
      {
        "id": "S6",
        "axis": "h",
        "rectIds": [
          "A",
          "C"
        ],
        "side": "left",
        "value": 8
      }
    ]
  },
  {
    "id": "level_97",
    "title": "達人 17: コの字回廊の要塞 [第1型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 6.5,
        "h": 8,
        "area": 52
      },
      {
        "id": "B",
        "x": 6.5,
        "y": 0,
        "w": 10,
        "h": 8,
        "area": 80
      },
      {
        "id": "C",
        "x": 16.5,
        "y": 0,
        "w": 7.5,
        "h": 8,
        "area": 60
      },
      {
        "id": "D",
        "x": 0,
        "y": 8,
        "w": 14,
        "h": 6,
        "area": 84
      },
      {
        "id": "E",
        "x": 14,
        "y": 8,
        "w": 2.5,
        "h": 6,
        "area": 15
      },
      {
        "id": "F",
        "x": 0,
        "y": 14,
        "w": 6.5,
        "h": 10,
        "area": 65
      },
      {
        "id": "G",
        "x": 6.5,
        "y": 14,
        "w": 7.5,
        "h": 4,
        "area": 30
      },
      {
        "id": "H",
        "x": 14,
        "y": 14,
        "w": 2.5,
        "h": 4,
        "area": 10
      },
      {
        "id": "I",
        "x": 6.5,
        "y": 18,
        "w": 10,
        "h": 6,
        "area": 60
      },
      {
        "id": "J",
        "x": 16.5,
        "y": 18,
        "w": 7.5,
        "h": 6,
        "area": 45
      }
    ],
    "clues": {
      "D_area": 84,
      "F_area": 65,
      "G_area": 30,
      "H_area": 10,
      "I_area": 60
    },
    "question": {
      "targetId": "C",
      "type": "area"
    },
    "solution": 60,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 24
      },
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "F"
        ],
        "side": "left",
        "value": 24
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "E",
          "H"
        ],
        "side": "right",
        "value": 10
      }
    ]
  },
  {
    "id": "level_98",
    "title": "達人 18: コの字回廊の要塞 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 2.5,
        "h": 8,
        "area": 20
      },
      {
        "id": "B",
        "x": 2.5,
        "y": 0,
        "w": 8,
        "h": 8,
        "area": 64
      },
      {
        "id": "C",
        "x": 10.5,
        "y": 0,
        "w": 7.5,
        "h": 8,
        "area": 60
      },
      {
        "id": "D",
        "x": 0,
        "y": 8,
        "w": 7,
        "h": 4,
        "area": 28
      },
      {
        "id": "E",
        "x": 7,
        "y": 8,
        "w": 3.5,
        "h": 4,
        "area": 14
      },
      {
        "id": "F",
        "x": 0,
        "y": 12,
        "w": 2.5,
        "h": 12,
        "area": 30
      },
      {
        "id": "G",
        "x": 2.5,
        "y": 12,
        "w": 4.5,
        "h": 8,
        "area": 36
      },
      {
        "id": "H",
        "x": 7,
        "y": 12,
        "w": 3.5,
        "h": 8,
        "area": 28
      },
      {
        "id": "I",
        "x": 2.5,
        "y": 20,
        "w": 8,
        "h": 4,
        "area": 32
      },
      {
        "id": "J",
        "x": 10.5,
        "y": 20,
        "w": 7.5,
        "h": 4,
        "area": 30
      }
    ],
    "clues": {
      "D_area": 28,
      "E_area": 14,
      "F_area": 30,
      "G_area": 36,
      "H_area": 28,
      "J_area": 30
    },
    "question": {
      "targetId": "C",
      "type": "h"
    },
    "solution": 8,
    "spans": [
      {
        "id": "S3",
        "axis": "h",
        "rectIds": [
          "A",
          "D",
          "F"
        ],
        "side": "left",
        "value": 24
      },
      {
        "id": "S5",
        "axis": "w",
        "rectIds": [
          "F",
          "I",
          "J"
        ],
        "side": "bottom",
        "value": 18
      }
    ]
  },
  {
    "id": "level_99",
    "title": "達人 19: 双塔の架け橋 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 4.5,
        "area": 18
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 10,
        "h": 4.5,
        "area": 45
      },
      {
        "id": "C",
        "x": 0,
        "y": 4.5,
        "w": 14,
        "h": 7.5,
        "area": 105
      },
      {
        "id": "D",
        "x": 20,
        "y": 0,
        "w": 8,
        "h": 12,
        "area": 96
      },
      {
        "id": "E",
        "x": 28,
        "y": 0,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "F",
        "x": 28,
        "y": 4.5,
        "w": 6,
        "h": 7.5,
        "area": 45
      },
      {
        "id": "G",
        "x": 0,
        "y": 12,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "H",
        "x": 4,
        "y": 12,
        "w": 16,
        "h": 2.5,
        "area": 40
      },
      {
        "id": "I",
        "x": 20,
        "y": 12,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "J",
        "x": 4,
        "y": 14.5,
        "w": 16,
        "h": 4.5,
        "area": 72
      },
      {
        "id": "K",
        "x": 20,
        "y": 14.5,
        "w": 8,
        "h": 4.5,
        "area": 36
      }
    ],
    "clues": {
      "B_area": 45,
      "B_w": 10,
      "D_area": 96,
      "E_area": 27,
      "F_area": 45,
      "G_area": 10,
      "H_area": 40
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 18,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B"
        ],
        "side": "top",
        "value": 14
      },
      {
        "id": "S2",
        "axis": "w",
        "rectIds": [
          "D",
          "E"
        ],
        "side": "top",
        "value": 14
      },
      {
        "id": "S5",
        "axis": "w",
        "rectIds": [
          "G",
          "H",
          "I"
        ],
        "side": "bottom",
        "value": 34
      }
    ]
  },
  {
    "id": "level_100",
    "title": "達人 20: 中空回廊の迷宮 [第2型]",
    "difficulty": "Grandmaster",
    "rects": [
      {
        "id": "A",
        "x": 0,
        "y": 0,
        "w": 4,
        "h": 2.5,
        "area": 10
      },
      {
        "id": "B",
        "x": 4,
        "y": 0,
        "w": 14,
        "h": 2.5,
        "area": 35
      },
      {
        "id": "C",
        "x": 18,
        "y": 0,
        "w": 4,
        "h": 7,
        "area": 28
      },
      {
        "id": "D",
        "x": 0,
        "y": 2.5,
        "w": 4,
        "h": 12,
        "area": 48
      },
      {
        "id": "E",
        "x": 12,
        "y": 2.5,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "F",
        "x": 4,
        "y": 7,
        "w": 8,
        "h": 7.5,
        "area": 60
      },
      {
        "id": "G",
        "x": 12,
        "y": 7,
        "w": 10,
        "h": 7.5,
        "area": 75
      },
      {
        "id": "H",
        "x": 0,
        "y": 14.5,
        "w": 12,
        "h": 4.5,
        "area": 54
      },
      {
        "id": "I",
        "x": 12,
        "y": 14.5,
        "w": 6,
        "h": 4.5,
        "area": 27
      },
      {
        "id": "J",
        "x": 18,
        "y": 14.5,
        "w": 4,
        "h": 4.5,
        "area": 18
      }
    ],
    "clues": {
      "B_area": 35,
      "D_area": 48,
      "E_area": 27,
      "F_area": 60,
      "G_area": 75,
      "I_area": 27,
      "J_area": 18
    },
    "question": {
      "targetId": "A",
      "type": "area"
    },
    "solution": 10,
    "spans": [
      {
        "id": "S1",
        "axis": "w",
        "rectIds": [
          "A",
          "B",
          "C"
        ],
        "side": "top",
        "value": 22
      },
      {
        "id": "S4",
        "axis": "h",
        "rectIds": [
          "G",
          "J"
        ],
        "side": "right",
        "value": 12
      }
    ]
  }
];

export function getPresetModel(id) {
  const data = PRESET_PUZZLES.find(p => p.id === id) || PRESET_PUZZLES[0];
  return new AreaMazeModel(data);
}
