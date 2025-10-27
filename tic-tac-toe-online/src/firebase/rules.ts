export const rules = {
  rules: {
    ".read": "auth != null",
    ".write": "auth != null",
    "games": {
      ".read": "auth != null",
      ".write": "auth != null",
      "$gameId": {
        ".validate": "newData.child('players').val().length <= 2",
        "players": {
          "$playerId": {
            ".validate": "newData.isString() && newData.val().length > 0"
          }
        },
        "board": {
          ".validate": "newData.val().length === 9"
        },
        "turn": {
          ".validate": "newData.val() === 'X' || newData.val() === 'O'"
        },
        "status": {
          ".validate": "newData.val() === 'ongoing' || newData.val() === 'finished'"
        }
      }
    }
  }
};