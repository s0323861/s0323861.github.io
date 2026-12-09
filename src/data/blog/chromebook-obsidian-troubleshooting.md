---
title: "ChromebookでObsidianを使う際に遭遇した2つの問題と解決方法"
pubDatetime: 2026-12-09T13:25:57Z
featured: false
draft: false
tags: ["Obsidian", "Chromebook", "Linux", "GitHub", "ChatGPT"]
description: "ChromebookのLinux環境でObsidianを使用する際に発生した日本語の文字化けとGitHubの認証エラーの解決方法を紹介します。"
---

昨日、MacとChromebookでObsidianのデータを共有できるように、GitHubを利用した同期環境を構築しました。

設定作業はChatGPTに教えてもらいながら進めたのですが、その途中で2つの問題に遭遇しました。

どちらも無事に解決することができたので、備忘録として解決方法を残しておきたいと思います。

## 1. Obsidianで日本語が文字化けする問題

ChromebookのLinux開発環境にObsidianをインストールし、Macで書いた日記を開いてみました。

ところが、日本語の文字がすべて「□□□□」のように表示されてしまいました。

### 原因

ChromebookのLinux環境に、日本語を表示するためのフォントが不足していたことが原因でした。

ChromeOSでは問題なく日本語が表示されていても、Linux環境には別途フォントのインストールが必要な場合があるようです。

### 解決方法

Chromebookのターミナルを開き、以下のコマンドを実行しました。

```bash
sudo apt update
sudo apt install fonts-noto-cjk fonts-noto-cjk-extra -y
```

続いて、フォントのキャッシュを更新します。

```bash
fc-cache -fv
```

その後、Obsidianを再起動すると、無事に日本語が表示されるようになりました！

Linux環境で日本語が四角形で表示される場合は、日本語フォントがインストールされているか確認してみるとよいと思います。

## 2. GitHubの認証エラーが発生する問題

MacのObsidianのデータをChromebookにダウンロードしようとしたところ、GitHubの認証時に以下のエラーメッセージが表示されました。

```text
Invalid username or token.
Password authentication is not supported for Git operations.
```

### 原因

GitHubでは、Gitの操作に通常のアカウントパスワードを使用する認証方式が廃止されています。

HTTPSで接続する場合はPersonal Access Tokenなどを使用する必要がありますが、今回はSSH公開鍵認証を利用することにしました。

### 解決方法

まず、ChromebookのターミナルでSSH鍵を作成します。

```bash
ssh-keygen -t ed25519 -C "obsidian-chromebook"
```

すでにSSH鍵が存在する場合は、誤って上書きしないように注意してください。

次に、作成した公開鍵を表示します。

```bash
cat ~/.ssh/id_ed25519.pub
```

表示された公開鍵をコピーし、GitHubの以下のページを開きます。

https://github.com/settings/keys

「New SSH key」をクリックし、公開鍵を登録します。

なお、GitHubに登録するのは公開鍵（.pub）です。秘密鍵は絶対に公開しないようにしましょう。

登録が完了したら、以下のコマンドで接続を確認します。

```bash
ssh -T git@github.com
```

初回接続時には、GitHub公式のSSHフィンガープリントを確認してください。

認証に成功したら、SSH形式のURLを使用してリポジトリをダウンロードします。

```bash
git clone git@github.com:ユーザー名/リポジトリ名.git
```

これで無事にGitHubからObsidianのデータをダウンロードすることができました。

## おわりに

今回の設定作業では、日本語フォントの問題やGitHubの認証エラーなど、いくつかのトラブルに遭遇しました。

しかし、一つひとつChatGPTに相談しながら解決していくことで、LinuxやGit、SSH認証についても勉強することができました。

現在は、MacとChromebookの両方でObsidianを使用し、GitHubを経由して日記のデータを同期できるようになっています。

月額料金をかけずに、このような環境を構築できるのは嬉しいですね。

パソコンの設定作業では、エラーが発生するとなかなか思い通りに進まないこともありますが、その問題を解決する過程もまた、勉強になるのだと改めて感じました。

今後も生成AIの力を借りながら、さまざまなことにチャレンジしていきたいと思います。
