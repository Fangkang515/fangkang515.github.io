# 三维视觉与模型压缩论文阅读指南

这份指南由方双康维护。下面按读者手头的数据和实验目标，列出可以从哪篇论文读起、应该对照哪些工作，以及怎样核验关键结果。文中数值均为相应论文报告的结果。

## 想编辑照片或视频里的三维场景

静态场景可以从 [Instruct-NeRF2NeRF](https://instruct-nerf2nerf.github.io/) 入门，看二维编辑结果如何传递到新的观察角度。[Chat-Edit-3D（ECCV 2024）](https://doi.org/10.1007/978-3-031-72946-1_12) 适合研究如何在同一场景上连续执行多轮指令。

如果视频里的主体也在运动，[Mono4DEditor](https://arxiv.org/abs/2510.09438) 研究如何在动态高斯中定位局部对象。[Chat-Edit-3D++（TPAMI 2026）](https://doi.org/10.1109/TPAMI.2026.3758822) 研究单目 4D 场景里的运动约束，以及语言模型如何为多轮编辑调用视觉工具。引用后两项贡献时请选择期刊版。可在[官方代码仓库的 Citation 段](https://github.com/Fangkang515/CE3D#citation)核对两版作者和 DOI，也可以下载 [TPAMI BibTeX](../../CE3D_Awesome/chat-edit-3d-plus-tpami.bib) 或 [ECCV BibTeX](../../CE3D_Awesome/chat-edit-3d-eccv.bib)。

## 只有几张照片，想检验新视角效果

[RegNeRF](https://jonbarron.info/regnerf/) 解释了少视角辐射场为何需要正则化。[DropGaussian](https://github.com/DCVL-3D/DropGaussian_release) 可作为逐个丢弃高斯的基线。[DropAnSH-GS](https://arxiv.org/abs/2602.20933) 研究邻居是否补偿了被丢弃的高斯，以及随视角变化的颜色是否会过拟合。

在该论文表 1 的 LLFF 三视图设置中，3DGS、DropGaussian 和 DropAnSH-GS 的 PSNR 分别为 19.17、20.33 和 20.68 dB。比较前请固定相机和测试集。单靠渲染质量无法证明三维几何准确。

[官方仓库的复现入口](https://github.com/Fangkang515/DropAnSH-GS#reproducing-the-sparse-view-experiments)包含运行命令、[相机划分和 PSNR 检查脚本](https://github.com/Fangkang515/DropAnSH-GS/blob/main/reproduction/llff_check.py)及[三种视图数量的参考结果](https://github.com/Fangkang515/DropAnSH-GS/blob/main/reproduction/llff-reference.json)。脚本采用公开对照方法的相机选择规则，完整训练实现、作者逐场景划分和检查点尚未随该仓库发布。

## 想从水下照片重建场景并恢复颜色

[SeaThru-NeRF](https://arxiv.org/abs/2304.07743) 可以帮助理解散射介质中的成像过程。[SeaSplat](https://arxiv.org/abs/2409.17345) 把水下成像模型引入高斯表示。[WaterClear-GS](https://arxiv.org/abs/2601.19753) 适合研究如何同时浏览新的水下视角，并估计清晰外观。

| 方法 | SeaThru-NeRF 数据集的新视角 PSNR（dB） | 跨场景平均训练时间（分钟） | 跨场景平均渲染 FPS | 平均色卡误差 ΔE₀₀ |
| --- | ---: | ---: | ---: | ---: |
| SeaSplat | 27.84 | 29.38 | 60.28 | 20.55 |
| WaterSplatting | 29.57 | 10.11 | 75.10 | 24.45 |
| WaterClear-GS | 29.93 | 14.25 | 175.23 | 19.09 |

来源为 [WaterClear-GS 表 1、表 2 和实验设置](https://arxiv.org/html/2601.19753v2)。论文使用单张 RTX 4090 实现 WaterClear-GS。PSNR 检验能否还原相机看到的水下画面，色卡误差检验颜色恢复。训练时间与渲染速度应按用途分别选择。

## 想压缩分类模型，但没有原训练图像

[ZeroQ](https://arxiv.org/abs/2001.00281) 展示了如何利用已有网络合成校准样本。[SQuant](https://arxiv.org/abs/2202.07471) 适合研究不生成校准样本的权重量化。[DFFG](https://proceedings.bmvc2023.cvml.group/514/) 适合保留了批归一化统计量、且合成图像本身成为瓶颈的情况。

在 ImageNet、ResNet-18、四比特权重和激活上，ZeroQ 的分类准确率为 63.38%。DFFG 在两倍生成速度配置下为 66.69%，在十倍配置下为 66.39%。见 [BMVC 正式论文表 2，第 9 页](https://papers.bmvc2023.cvml.group/0514.pdf#page=9)。十倍对应校准样本的生成速度。目标设备上的推理延迟仍需要单独实测。

## 按实验条件查看数据

[三维与动态场景编辑对照表](https://sk-fun.top/Research_Awesome/field-guide/scene-editing/zh.html) · [3D and 4D editing](https://sk-fun.top/Research_Awesome/field-guide/scene-editing/) · [CSV](../../Research_Awesome/field-guide/scene-editing/scene-editing.csv)

[少视角重建对照表](https://sk-fun.top/Research_Awesome/field-guide/sparse-view-reconstruction/zh.html) · [Sparse-view reconstruction](https://sk-fun.top/Research_Awesome/field-guide/sparse-view-reconstruction/) · [CSV](../../Research_Awesome/field-guide/sparse-view-reconstruction/sparse-view-reconstruction.csv)

[水下成像对照表](https://sk-fun.top/Research_Awesome/field-guide/underwater-3d/zh.html) · [Underwater imaging](https://sk-fun.top/Research_Awesome/field-guide/underwater-3d/) · [CSV](../../Research_Awesome/field-guide/underwater-3d/underwater-3d.csv)

[无数据量化对照表](https://sk-fun.top/Research_Awesome/field-guide/data-free-quantization/zh.html) · [Data-free quantization](https://sk-fun.top/Research_Awesome/field-guide/data-free-quantization/) · [CSV](../../Research_Awesome/field-guide/data-free-quantization/data-free-quantization.csv)

[全部论文和预印本的 BibTeX](../../Research_Awesome/papers.bib) · [LLFF 相机划分工具](https://sk-fun.top/DropAnSH-GS_Awesome/reproduce/#builder)
