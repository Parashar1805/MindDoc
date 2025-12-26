import torch
import torch.nn as nn

class StarBlock(nn.Module):
    def __init__(self, in_channels, out_channels):
        super(StarBlock, self).__init__()
        self.depthwise1 = nn.Conv1d(in_channels, in_channels, kernel_size=3, padding=1, groups=in_channels)
        self.bn1 = nn.BatchNorm1d(in_channels)

        self.fc1 = nn.Conv1d(in_channels, out_channels, kernel_size=1)
        self.fc2 = nn.Conv1d(in_channels, out_channels, kernel_size=1)
        self.relu = nn.ReLU6(inplace=True)

        self.fc3 = nn.Conv1d(out_channels, out_channels, kernel_size=1)
        self.depthwise2 = nn.Conv1d(out_channels, out_channels, kernel_size=3, padding=1, groups=out_channels)
        self.shortcut = nn.Conv1d(in_channels, out_channels, kernel_size=1) \
            if in_channels != out_channels else nn.Identity()

    def forward(self, x):
        residual = self.shortcut(x)
        out = self.depthwise1(x)
        out = self.bn1(out)

        y1 = self.fc1(out)
        y2 = self.fc2(out)
        y = self.relu(y1) * y2  # star operation (element-wise multiplication)
        y = self.fc3(y)
        y = self.depthwise2(y)

        return y + residual
class StarNet(nn.Module):
    def __init__(self, input_channels=16, stage_channels=[32, 64, 128, 256], blocks_per_stage=[1, 2, 3, 2]):
        super(StarNet, self).__init__()
        self.stages = nn.ModuleList()
        in_channels = input_channels
        for stage_idx, (out_channels, num_blocks) in enumerate(zip(stage_channels, blocks_per_stage)):
            stage = []
            # Initial downsampling layer
            stage.append(nn.Conv1d(in_channels, out_channels, kernel_size=3, stride=2, padding=1))
            stage.append(nn.BatchNorm1d(out_channels))
            stage.append(nn.ReLU(inplace=True))
            # Add StarBlocks
            for _ in range(num_blocks):
                stage.append(StarBlock(out_channels, out_channels))
            self.stages.append(nn.Sequential(*stage))
            in_channels = out_channels
        self.out_channels = stage_channels[-1]
    def forward(self, x):
        for stage in self.stages:
            x = stage(x)
        return x
class ClassifierHead(nn.Module):
    def __init__(self, in_channels, num_classes=2):
        super(ClassifierHead, self).__init__()
        self.pool = nn.AdaptiveAvgPool1d(1)  # Global average pooling
        self.fc = nn.Linear(in_channels, num_classes)

    def forward(self, x):
        x = self.pool(x).squeeze(-1)  # (B, C, 1) -> (B, C)
        x = self.fc(x)
        return x
class L_SCLNet(nn.Module):
    def __init__(self, input_channels=16, num_classes=2):
        super(L_SCLNet, self).__init__()
        self.backbone = StarNet(input_channels=input_channels)
        self.classifier = ClassifierHead(in_channels=256, num_classes=num_classes)
    def forward(self, x):
        x = self.backbone(x)
        x = self.classifier(x)
        return x