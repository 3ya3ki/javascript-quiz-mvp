import type { QuizQuestion } from "@/types/quiz";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    question:
      "次のうち、JavaScriptで変数を宣言するときに使えるキーワードはどれですか？",
    choices: ["value", "let", "print", "define"],
    answer: 1,
    explanation:
      "JavaScriptでは主に `let` と `const` で変数を宣言します。まずは「値が変わるなら let、変えないなら const」と覚えると学びやすいです。",
  },
  {
    id: 2,
    question: "`const` で宣言した変数について、正しい説明はどれですか？",
    choices: [
      "あとから別の値を再代入できる",
      "必ず数字しか入れられない",
      "あとから再代入できない",
      "配列には使えない",
    ],
    answer: 2,
    explanation:
      "`const` は再代入できません。値を入れ替える予定があるときは `let`、基本的に変えない値には `const` を使うのが定番です。",
  },
  {
    id: 3,
    question:
      "配列 `const fruits = ['apple', 'banana', 'orange']` で、`banana` を取り出す添字はどれですか？",
    choices: ["0", "1", "2", "3"],
    answer: 1,
    explanation:
      "JavaScriptの配列は 0 から始まります。`apple` が 0、`banana` が 1、`orange` が 2 です。",
  },
  {
    id: 4,
    question:
      "オブジェクト `const user = { name: 'Sora', age: 18 }` の `name` を取得する書き方はどれですか？",
    choices: ["user->name", "user[name]", "user.name", "user::name"],
    answer: 2,
    explanation:
      "オブジェクトのプロパティは `user.name` のようにドット記法でよく取得します。文字列キーを使う場合は `user['name']` でも取得できます。",
  },
  {
    id: 5,
    question:
      "次の関数を実行した結果はどれですか？\n`function add(a, b) { return a + b; }`\n`add(2, 3)`",
    choices: ["23", "5", "undefined", "error"],
    answer: 1,
    explanation:
      "`return a + b` は、受け取った2つの値を足した結果を返します。`2 + 3` なので答えは `5` です。",
  },
  {
    id: 6,
    question: "「a が b より大きいか」を調べる式として正しいものはどれですか？",
    choices: ["a < b", "a > b", "a = b", "a => b"],
    answer: 1,
    explanation:
      "`>` は「左が右より大きい」を表す比較演算子です。`=` は代入、`=>` はアロー関数で使われる記号です。",
  },
  {
    id: 7,
    question:
      "`if (score >= 80) { ... }` の中身が実行されるのは、どんなときですか？",
    choices: [
      "score が 80 未満のとき",
      "score が 80 以上のとき",
      "score が文字列のときだけ",
      "いつでも実行される",
    ],
    answer: 1,
    explanation:
      "`>=` は「以上」を意味します。つまり `score` が 80、81、90 のように 80 以上なら `if` の中が実行されます。",
  },
  {
    id: 8,
    question: "`for (let i = 0; i < 3; i++)` のループ本体は何回実行されますか？",
    choices: ["1回", "2回", "3回", "4回"],
    answer: 2,
    explanation:
      "`i` は 0、1、2 の3つの値を取ります。`3` になった時点で `i < 3` が false になるので、合計3回実行されます。",
  },
  {
    id: 9,
    question: "JavaScriptの真偽値(Boolean)として正しい組み合わせはどれですか？",
    choices: ["yes と no", "1 と 0", "true と false", "on と off"],
    answer: 2,
    explanation:
      "JavaScriptで真偽値を表す基本の値は `true` と `false` です。`if` 文の条件判定でもこの考え方が土台になります。",
  },
  {
    id: 10,
    question: "`===` と `==` の違いとして正しい説明はどれですか？",
    choices: [
      "`===` は値だけを比べる",
      "`==` は型も含めて厳密に比べる",
      "`===` は値と型の両方を比べる",
      "どちらもまったく同じ意味",
    ],
    answer: 2,
    explanation:
      "`===` は値と型の両方を比較する厳密比較です。初学者のうちは、意図しない型変換を避けやすい `===` を優先して使うのがおすすめです。",
  },
];
