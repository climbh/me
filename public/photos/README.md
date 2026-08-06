# 本地照片目录

把照片文件放在这个目录，例如：

```text
public/photos/weekend.jpg
```

然后在 `src/lib/photos.ts` 中填写：

```ts
image: '/photos/weekend.jpg'
```

推荐使用 WebP 或压缩后的 JPG，单张图片建议控制在 1 MB 以内。文件名尽量使用小写英文、数字和连字符。
