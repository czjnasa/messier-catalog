"use client";

import Link from "next/link";
import { messierObjects } from "@/data/messier-objects";
import { useState, useMemo } from "react";

const typeMap: Record<string, string> = {
  "Nebula": "星云",
  "Galaxy": "星系",
  "Cluster": "星团",
  "Globular Cluster": "球状星团",
  "Open Cluster": "疏散星团",
  "Planetary Nebula": "行星状星云",
  "Diffuse Nebula": "弥漫星云",
  "Supernova Remnant": "超新星遗迹",
  "Spiral Galaxy": "旋涡星系",
  "Elliptical Galaxy": "椭圆星系",
  "Lenticular (S0) Galaxy": "透镜星系",
  "Irregular Galaxy": "不规则星系",
  "Dwarf elliptical galaxy": "矮椭圆星系",
  "Double Star": "双星",
  "Star Cloud": "星云",
  "Group/Asterism": "星群",
};

const seasonMap: Record<string, string> = {
  Spring: "春季",
  Summer: "夏季",
  Autumn: "秋季",
  Winter: "冬季",
};

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSeason, setSelectedSeason] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");

  const filteredObjects = useMemo(() => {
    return messierObjects.filter((obj) => {
      const matchesSearch =
        searchTerm === "" ||
        obj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        obj.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        obj.constellation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        obj.ngc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        `m${obj.id}`.includes(searchTerm.toLowerCase());

      const matchesType =
        selectedType === "" ||
        obj.type === selectedType ||
        obj.type === typeMap[selectedType] ||
        (selectedType === "Nebula" && obj.type.includes("星云")) ||
        (selectedType === "Galaxy" && obj.type.includes("星系")) ||
        (selectedType === "Cluster" && obj.type.includes("星团"));

      const matchesSeason = selectedSeason === "" || obj.season === seasonMap[selectedSeason] || obj.season === selectedSeason;

      let matchesDifficulty = true;
      if (selectedDifficulty === "1") {
        matchesDifficulty = obj.difficulty <= 3;
      } else if (selectedDifficulty === "2") {
        matchesDifficulty = obj.difficulty >= 4 && obj.difficulty <= 6;
      } else if (selectedDifficulty === "3") {
        matchesDifficulty = obj.difficulty >= 7;
      }

      return matchesSearch && matchesType && matchesSeason && matchesDifficulty;
    });
  }, [searchTerm, selectedType, selectedSeason, selectedDifficulty]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            梅西耶星云星团表
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            探索由查尔斯·梅西耶记录的所有110个深空天体
          </p>
        </header>

        <ObservationGuide />

        <div className="mb-8 mt-8 flex flex-col gap-4 rounded-lg bg-white p-6 shadow-md dark:bg-zinc-800">
          <input
            type="text"
            placeholder="按名称、类型或星座搜索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 placeholder-zinc-500 focus:border-blue-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-50"
          />

          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                类型
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-50"
              >
                <option value="">全部类型</option>
                <option value="Nebula">星云</option>
                <option value="Galaxy">星系</option>
                <option value="Cluster">星团</option>
                <option value="球状星团">球状星团</option>
                <option value="疏散星团">疏散星团</option>
                <option value="行星状星云">行星状星云</option>
                <option value="弥漫星云">弥漫星云</option>
                <option value="超新星遗迹">超新星遗迹</option>
                <option value="Spiral Galaxy">旋涡星系</option>
                <option value="Elliptical Galaxy">椭圆星系</option>
                <option value="Lenticular (S0) Galaxy">透镜星系</option>
              </select>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                季节
              </label>
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-50"
              >
                <option value="">全部季节</option>
                <option value="Spring">春季</option>
                <option value="Summer">夏季</option>
                <option value="Autumn">秋季</option>
                <option value="Winter">冬季</option>
              </select>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                难度
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-50"
              >
                <option value="">全部</option>
                <option value="1">容易 (1-3)</option>
                <option value="2">中等 (4-6)</option>
                <option value="3">困难 (7-10)</option>
              </select>
            </div>
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            显示 {filteredObjects.length} / {messierObjects.length} 个天体
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredObjects.map((obj) => (
            <Link
              key={obj.id}
              href={`/objects/${obj.id}`}
              className="group block overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-zinc-800"
            >
              <div className="relative aspect-square bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-600">
                {obj.imageUrl ? (
                  <img
                    src={obj.imageUrl}
                    alt={obj.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-6xl font-bold text-zinc-400 dark:text-zinc-500">
                      M{obj.id}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4">
                <h2 className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  M{obj.id}: {obj.name}
                </h2>
                  <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {typeMap[obj.type] || obj.type}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">
                      {obj.constellation}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">
                      星等 {obj.magnitude}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">
                      {seasonMap[obj.season] || obj.season}
                    </span>
                  </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredObjects.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-xl text-zinc-600 dark:text-zinc-400">
              没有匹配的天体。请尝试调整您的筛选条件。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ObservationGuide() {
  return (
    <div className="rounded-lg bg-blue-50 p-6 shadow-md dark:bg-blue-950">
      <h2 className="mb-4 text-2xl font-bold text-blue-900 dark:text-blue-100">
        观测指南
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-lg font-semibold text-blue-900 dark:text-blue-100">
            初学者提示
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• 从难度1-3的天体开始</li>
            <li>• 先使用双筒望远镜，再使用天文望远镜</li>
            <li>• 在远离城市灯光的暗处观测</li>
            <li>• 让眼睛适应黑暗环境20-30分钟</li>
            <li>• 使用星图或应用程序帮助定位</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 text-lg font-semibold text-blue-900 dark:text-blue-100">
            最佳观测季节
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• <strong>春季：</strong>室女座星团(M87, M49)、狮子座星系</li>
            <li>• <strong>夏季：</strong>M13, M27, M31, M57, M8</li>
            <li>• <strong>秋季：</strong>M31, M45, M1</li>
            <li>• <strong>冬季：</strong>M42, M45, M78, M1</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
