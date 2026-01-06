import Link from "next/link";
import { notFound } from "next/navigation";
import { messierObjects } from "@/data/messier-objects";

export async function generateStaticParams() {
  return messierObjects.map((obj) => ({
    id: obj.id.toString(),
  }));
}

export default async function ObjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const obj = messierObjects.find((o) => o.id === parseInt(resolvedParams.id));

  if (!obj) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          <svg
            className="mr-2 h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          返回画廊
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h1 className="mb-2 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
              M{obj.id}: {obj.name}
            </h1>
            <p className="mb-4 text-xl text-zinc-600 dark:text-zinc-400">
              {obj.ngc}
            </p>

            <div className="mb-6 aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-600">
              {obj.imageUrl ? (
                <img
                  src={obj.imageUrl}
                  alt={obj.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-8xl font-bold text-zinc-400 dark:text-zinc-500">
                    M{obj.id}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="mb-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                描述
              </h2>
              <p className="text-zinc-700 dark:text-zinc-300">
                {obj.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  类型
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{obj.type}</p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  星座
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {obj.constellation}
                </p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  赤经
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {obj.rightAscension}
                </p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  赤纬
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{obj.declination}</p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  视星等
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{obj.magnitude}</p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  距离
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{obj.distance}</p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  大小
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{obj.size}</p>
              </div>

              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-800">
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  季节
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{obj.season}</p>
              </div>
            </div>

            <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-950">
              <h2 className="mb-2 text-xl font-semibold text-amber-900 dark:text-amber-100">
                观测指南
              </h2>
              <p className="text-amber-800 dark:text-amber-200">
                {obj.bestObservationConditions}
              </p>
              <div className="mt-3">
                <span className="text-sm font-semibold text-amber-900 dark:text-amber-100">
                  难度：
                </span>
                <span className="ml-2 text-amber-800 dark:text-amber-200">
                  {obj.difficulty}/10
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
              <h3 className="mb-2 font-semibold text-blue-900 dark:text-blue-100">
                发现信息
              </h3>
              <p className="text-blue-800 dark:text-blue-200">
                发现于 {obj.discoveryYear} 年
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
