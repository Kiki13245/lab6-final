import { createPost } from '../actions';

export default function CreatePostPage() {
  return (
    <div className="max-w-lg mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Создать пост</h1>
      <form action={createPost} className="space-y-4">
        <div>
          <input
            name="title"
            placeholder="Заголовок"
            required
            className="border p-2 w-full"
          />
        </div>
        <div>
          <textarea
            name="body"
            placeholder="Текст поста"
            rows={5}
            required
            className="border p-2 w-full"
          />
        </div>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          Создать
        </button>
      </form>
    </div>
  );
}