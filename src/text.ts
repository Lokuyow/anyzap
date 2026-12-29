import { ZapError, type ZapErrorCode } from "./lnurl.ts";
import { unitOf } from "./dom.ts";
import type { Doubt } from "./recipient.ts";

export type Language = "en" | "ja";

const en = {
  titleTo: (id: string) => `To ${id}`,
  close: "Close",
  back: "Back",
  zap: "Send a Zap",
  zapShort: "Zap",
  zapAmount: (sats: string) => `Send ${sats} ${unitOf(sats)}`,

  received: "Received Zaps",
  seeReceived: "See received Zaps",
  openList: "Open the list of Zaps",
  loading: "Loading...",
  empty: ["No Zaps yet!", "Send the first Zap!"],
  more: "Show more",
  showing: (count: number) => `Showing ${count} Zaps`,
  noneVerified: "No Zaps could be verified yet.",
  openUnverified: "See the unverified Zaps",
  unreachable: "Couldn't reach the relays.",
  retry: "Try again",
  anonymousSender: "anonymous",
  nameless: "nameless",
  unverified: "unverified",
  unverifiedHint:
    "This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",
  openPost: "Open the zapped post",

  sendTo: "To",
  you: "You",
  preview: "This is how it will look",
  extensionAccount: "Extension account",
  showName: "Show my name",
  logIn: "Log in to show my name",
  change: "Change",
  changeAccount: "Change the account",
  amount: "Amount in sats",
  pickAmount: "Pick an amount",
  comment: "Comment (optional)",
  anonymous: "Zap anonymously",
  publicNamed: "Anyone will be able to see your name, the amount and your comment.",
  publicAnonymous: "Your name won't be shown. Anyone will be able to see the amount and your comment.",
  approveInApp: "Approve it in your signer app",
  approveInNosskey: "Approve it in Nosskey",
  split: (count: number) =>
    `This post asks to split Zaps between ${count} people. This Zap will go to the author alone.`,
  doubts: {
    contact:
      "The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",
    otherAdmin:
      "This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",
    unknownAdmin: "It couldn't be checked whether this account runs the relay. Check who it is first.",
  } satisfies Record<Doubt, string>,
  checkingRecipient: "Checking the recipient...",
  confirmContact: "Zap this account",
  gettingInvoice: "Getting an invoice...",
  wholeSats: "Enter a whole number of sats.",
  range: (min: string, max: string) => `The recipient's wallet accepts ${min} to ${max} sats.`,

  payment: "Payment",
  payTo: (address: string) => `to ${address}`,
  waiting: "Waiting for the payment... If you have paid already, you can close this. Don't pay again.",
  copy: "Copy invoice",
  copied: "Copied!",
  copyFailed: "Couldn't copy",
  browserWallet: "Pay with the browser wallet",
  browserWalletFailed: "The browser wallet didn't pay. You can pay with the QR code instead.",
  wallet: "Lightning wallet",
  defaultWallet: "Default wallet",
  otherWallet: "Another wallet",
  openWallet: "Open wallet",
  sent: "Payment sent. Waiting for the Zap to arrive...",
  arrived: "Your Zap has arrived",

  errors: {
    noPost: "Couldn't find the post to zap on the relays.",
    noRecipient: "This page doesn't say who receives its Zaps, so there is nobody to zap.",
    relayUnreachable: "Couldn't read the relay's information, so there is nobody to zap.",
    noRelayContact: "The relay doesn't say whose it is, so there is nobody to zap.",
    noProfile: "Couldn't find the recipient's profile on the relays.",
    noAddress: "The recipient has no Lightning address, so they can't receive Zaps.",
    walletUnreachable: "Couldn't reach the recipient's Lightning wallet.",
    zapsUnsupported: "The recipient's wallet doesn't support Zaps.",
    walletInvalid: "The recipient's wallet sent an invalid answer.",
    walletRefused: "The recipient's wallet refused the request.",
    wrongAmount: "The recipient's wallet sent an invoice for a different amount, so it isn't shown.",
    notAZap: "The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",
    notSigned: "The Zap wasn't signed. Try again, or send it anonymously.",
    badSignature: "The signature that came back is invalid.",
  } satisfies Record<ZapErrorCode, string>,
  unknownError: "Something went wrong. Please try again.",
};

export type Text = typeof en;

const ja: Text = {
  titleTo: (id) => `${id} へのZap`,
  close: "閉じる",
  back: "戻る",
  zap: "Zapを送る",
  zapShort: "Zap",
  zapAmount: (sats) => `${sats} ${unitOf(sats)}を送る`,

  received: "届いたZap",
  seeReceived: "届いたZapを見る",
  openList: "Zapの一覧を開く",
  loading: "読み込み中...",
  empty: ["まだZapがありません", "最初のZapを送ろう！"],
  more: "もっと見る",
  showing: (count) => `${count}件のZapを表示しています`,
  noneVerified: "確認できたZapはまだありません。",
  openUnverified: "未確認のZapを見る",
  unreachable: "リレーにつながりませんでした。",
  retry: "もう一度試す",
  anonymousSender: "匿名",
  nameless: "名前なし",
  unverified: "未確認",
  unverifiedHint:
    "受取人が今使っているウォレットから出たものだと確認できません。以前のウォレットや別の人に届いたものか、偽のZapの可能性があります。",
  openPost: "Zapされた投稿を開く",

  sendTo: "送り先",
  you: "あなた",
  preview: "こう表示されます",
  extensionAccount: "拡張機能のアカウント",
  showName: "名前を表示",
  logIn: "ログインして名前を出す",
  change: "変更",
  changeAccount: "アカウントを変更",
  amount: "金額（sats）",
  pickAmount: "金額を選ぶ",
  comment: "コメント（任意）",
  anonymous: "匿名で送る",
  publicNamed: "あなたの名前、金額、コメントは誰でも見られます。",
  publicAnonymous: "名前は出ません。金額とコメントは誰でも見られます。",
  approveInApp: "署名アプリで許可してください",
  approveInNosskey: "Nosskeyで許可してください",
  split: (count) => `この投稿はZapを${count}人で分ける設定ですが、このZapは投稿者だけに届きます。`,
  doubts: {
    contact:
      "リレーが連絡先として公開しているアカウントです。運営者の受取口とは限らないので、先に誰のアカウントかを確かめてください。",
    otherAdmin: "このZapは、リレーが公開している管理者とは別の人に届きます。先に誰のアカウントかを確かめてください。",
    unknownAdmin: "このアカウントがリレーの管理者かどうかを確かめられませんでした。先に誰のアカウントかを確かめてください。",
  },
  checkingRecipient: "受取人を確認中...",
  confirmContact: "このアカウントに送る",
  gettingInvoice: "インボイスを取得中...",
  wholeSats: "satsを整数で入力してください。",
  range: (min, max) => `受取人のウォレットが受け取れるのは${min}〜${max} satsです。`,

  payment: "支払い",
  payTo: (address) => `宛先: ${address}`,
  waiting: "支払いを待っています... 支払い済みなら閉じてかまいません。もう一度払う必要はありません。",
  copy: "インボイスをコピー",
  copied: "コピーしました",
  copyFailed: "コピーできませんでした",
  browserWallet: "ブラウザのウォレットで払う",
  browserWalletFailed: "ブラウザのウォレットでは支払われませんでした。QRコードでも支払えます。",
  wallet: "ライトニングウォレット",
  defaultWallet: "標準のウォレット",
  otherWallet: "ほかのウォレットを選ぶ",
  openWallet: "ウォレットを開く",
  sent: "支払いました。Zapが届くのを待っています...",
  arrived: "Zapが届きました",

  errors: {
    noPost: "Zapする投稿がリレーに見つかりませんでした。",
    noRecipient: "このページにはZapの受取人が設定されていないため、送り先がありません。",
    relayUnreachable: "リレーの情報を読めないため、Zapの送り先が分かりません。",
    noRelayContact: "リレーが管理者のアカウントを公開していないため、Zapの送り先がありません。",
    noProfile: "受取人のプロフィールがリレーに見つかりませんでした。",
    noAddress: "受取人がライトニングアドレスを設定していないため、Zapを送れません。",
    walletUnreachable: "受取人のウォレットにつながりませんでした。",
    zapsUnsupported: "受取人のウォレットはZapに対応していません。",
    walletInvalid: "受取人のウォレットから正しい応答がありませんでした。",
    walletRefused: "受取人のウォレットに断られました。",
    wrongAmount: "受取人のウォレットから違う金額のインボイスが届いたため、表示しません。",
    notAZap: "受取人のウォレットがZapではない通常のインボイスを返したため、表示しません。",
    notSigned: "署名されませんでした。もう一度試すか、匿名で送ってください。",
    badSignature: "正しい署名が返りませんでした。",
  },
  unknownError: "うまくいきませんでした。もう一度試してください。",
};

const texts: Record<Language, Text> = { en, ja };

/** The language asked for, or else the visitor's own, or else English. */
export function pickLanguage(requested: string | undefined): Language {
  const wanted = requested ? [requested] : navigator.languages;
  for (const tag of wanted) {
    const language = tag.toLowerCase().split("-")[0];
    if (language === "ja" || language === "en") return language;
  }
  return "en";
}

export const textFor = (language: Language): Text => texts[language];

/** Cuts a text without cutting an emoji in two. */
export function shortenEnd(text: string, maximum: number): string {
  if (text.length <= maximum) return text;
  const characters = [...text];
  return characters.length > maximum ? `${characters.slice(0, maximum - 1).join("")}…` : text;
}

/** Leaves out the middle of a very long address, because its end says whose it is. */
export const shortenMiddle = (address: string, maximum: number, end: number): string =>
  address.length > maximum ? `${address.slice(0, maximum - end - 1)}…${address.slice(-end)}` : address;

/** Says what went wrong, with the wallet's own words if it gave any. */
export function explain(error: unknown, text: Text): string {
  if (!(error instanceof ZapError)) return text.unknownError;
  const message = text.errors[error.code];
  return error.detail ? `${message} (${error.detail})` : message;
}
