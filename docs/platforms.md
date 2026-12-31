---
sidebar_label: Platforms & Devices
sidebar_position: 1
description: The canonical robot platforms and the public devices of OpenRoSDE, each in a repository of its own.
---

# Platforms & Devices

The canonical platforms and the public devices of OpenRoSDE live in repositories of their own, under the Apache License 2.0, each with the layout of the core.
OpenRoSDE finds them by name once they are cloned into `extensions/`, as the [Extensions](guides/extensions.md) guide describes.

## 🤖 Robot Platforms

A platform holds one robot as sold, with its public drivers.
A platform that ends with `-ros1` runs ROS 1 Noetic, and one that ends with `-ros2` runs ROS 2 Lyrical, and has moved in simulation alone so far, never on a real robot, as the [ROS 2](guides/ros2.md) guide describes.
The [Roadmap](project/roadmap.md#ros-2-beside-ros-1) says what each platform and device has run with on ROS 2.

:::warning

**ROS 2 is experimental, and no real robot has moved on it yet.**
The driver of the UR5e has read the state of a real arm and of its gripper, and a real RealSense D435i has run, while everything else on ROS 2 has run in simulation or with mock hardware only.
Keep a person beside a real robot, with its emergency stop at hand, for its first motions on ROS 2.

:::

| Picture                                                                                  | Platform           | Robot                                                                                                        | Repository                                                                                                                 | Documentation                                                                                                                                              |
| ---------------------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="/img/robots/turtlebot3.svg" alt="Silhouette of the TurtleBot3" width="72" />   | `turtlebot3-ros1`  | [Robotis TurtleBot3 (Waffle Pi)](https://emanual.robotis.com/docs/en/platform/turtlebot3/overview/)          | [https://github.com/openrosde/openrosde-platform-turtlebot3](https://github.com/openrosde/openrosde-platform-turtlebot3)   | [docs/robot-platforms/turtlebot3-ros1.md](https://github.com/openrosde/openrosde-platform-turtlebot3/blob/main/docs/robot-platforms/turtlebot3-ros1.md)    |
| <img src="/img/robots/turtlebot3.svg" alt="Silhouette of the TurtleBot3" width="72" />   | `turtlebot3-ros2`  | [Robotis TurtleBot3 (Waffle Pi)](https://emanual.robotis.com/docs/en/platform/turtlebot3/overview/) on ROS 2 | [https://github.com/openrosde/openrosde-platform-turtlebot3](https://github.com/openrosde/openrosde-platform-turtlebot3)   | [docs/robot-platforms/turtlebot3-ros2.md](https://github.com/openrosde/openrosde-platform-turtlebot3/blob/main/docs/robot-platforms/turtlebot3-ros2.md)    |
| <img src="/img/robots/ur5e.svg" alt="Silhouette of the UR5e" width="72" />               | `ur5e-ros1`        | [Universal Robots UR5e](https://www.universal-robots.com/products/ur5e/)                                     | [https://github.com/openrosde/openrosde-platform-ur5e](https://github.com/openrosde/openrosde-platform-ur5e)               | [docs/robot-platforms/ur5e-ros1.md](https://github.com/openrosde/openrosde-platform-ur5e/blob/main/docs/robot-platforms/ur5e-ros1.md)                      |
| <img src="/img/robots/ur5e.svg" alt="Silhouette of the UR5e" width="72" />               | `ur5e-ros2`        | [Universal Robots UR5e](https://www.universal-robots.com/products/ur5e/) on ROS 2                            | [https://github.com/openrosde/openrosde-platform-ur5e](https://github.com/openrosde/openrosde-platform-ur5e)               | [docs/robot-platforms/ur5e-ros2.md](https://github.com/openrosde/openrosde-platform-ur5e/blob/main/docs/robot-platforms/ur5e-ros2.md)                      |
| <img src="/img/robots/fetch.svg" alt="Silhouette of the Fetch" width="72" />             | `fetch-ros1`       | [Fetch Robotics Fetch](https://fetchrobotics.github.io/docs/)                                                | [https://github.com/openrosde/openrosde-platform-fetch](https://github.com/openrosde/openrosde-platform-fetch)             | [docs/robot-platforms/fetch-ros1.md](https://github.com/openrosde/openrosde-platform-fetch/blob/main/docs/robot-platforms/fetch-ros1.md)                   |
| <img src="/img/robots/sciurus17.svg" alt="Silhouette of the Sciurus17" width="72" />     | `sciurus17-ros1`   | [RT Sciurus17](https://rt-net.jp/products/sciurus17/)                                                        | [https://github.com/openrosde/openrosde-platform-sciurus17](https://github.com/openrosde/openrosde-platform-sciurus17)     | [docs/robot-platforms/sciurus17-ros1.md](https://github.com/openrosde/openrosde-platform-sciurus17/blob/main/docs/robot-platforms/sciurus17-ros1.md)       |
| <img src="/img/robots/sciurus17.svg" alt="Silhouette of the Sciurus17" width="72" />     | `sciurus17-ros2`   | [RT Sciurus17](https://rt-net.jp/products/sciurus17/) on ROS 2                                               | [https://github.com/openrosde/openrosde-platform-sciurus17](https://github.com/openrosde/openrosde-platform-sciurus17)     | [docs/robot-platforms/sciurus17-ros2.md](https://github.com/openrosde/openrosde-platform-sciurus17/blob/main/docs/robot-platforms/sciurus17-ros2.md)       |
| <img src="/img/robots/cobotta.svg" alt="Silhouette of the COBOTTA" width="72" />         | `cobotta-ros1`     | [Denso COBOTTA](https://www.denso-wave.com/en/robot/product/collaborative/cobotta.html)                      | [https://github.com/openrosde/openrosde-platform-cobotta](https://github.com/openrosde/openrosde-platform-cobotta)         | [docs/robot-platforms/cobotta-ros1.md](https://github.com/openrosde/openrosde-platform-cobotta/blob/main/docs/robot-platforms/cobotta-ros1.md)             |
| <img src="/img/robots/cobotta.svg" alt="Silhouette of the COBOTTA" width="72" />         | `cobotta-ros2`     | [Denso COBOTTA](https://www.denso-wave.com/en/robot/product/collaborative/cobotta.html) on ROS 2             | [https://github.com/openrosde/openrosde-platform-cobotta](https://github.com/openrosde/openrosde-platform-cobotta)         | [docs/robot-platforms/cobotta-ros2.md](https://github.com/openrosde/openrosde-platform-cobotta/blob/main/docs/robot-platforms/cobotta-ros2.md)             |
| <img src="/img/robots/hsr.svg" alt="Silhouette of the HSR" width="72" />                 | `hsr-ros1`         | [Toyota HSR (Human Support Robot)](https://github.com/hsr-project)                                           | [https://github.com/openrosde/openrosde-platform-hsr](https://github.com/openrosde/openrosde-platform-hsr)                 | [docs/robot-platforms/hsr-ros1.md](https://github.com/openrosde/openrosde-platform-hsr/blob/main/docs/robot-platforms/hsr-ros1.md)                         |
| <img src="/img/robots/hsr.svg" alt="Silhouette of the HSR" width="72" />                 | `hsr-ros2`         | [Toyota HSR (Human Support Robot)](https://github.com/hsr-project) on ROS 2                                  | [https://github.com/openrosde/openrosde-platform-hsr](https://github.com/openrosde/openrosde-platform-hsr)                 | [docs/robot-platforms/hsr-ros2.md](https://github.com/openrosde/openrosde-platform-hsr/blob/main/docs/robot-platforms/hsr-ros2.md)                         |
| <img src="/img/robots/kachaka.svg" alt="Silhouette of the Kachaka" width="72" />         | `kachaka-ros2`     | [Preferred Robotics Kachaka](https://kachaka.life/) on ROS 2                                                 | [https://github.com/openrosde/openrosde-platform-kachaka](https://github.com/openrosde/openrosde-platform-kachaka)         | [docs/robot-platforms/kachaka-ros2.md](https://github.com/openrosde/openrosde-platform-kachaka/blob/main/docs/robot-platforms/kachaka-ros2.md)             |
| <img src="/img/robots/reachy-mini.svg" alt="Silhouette of the Reachy Mini" width="72" /> | `reachy-mini-ros2` | [Pollen Robotics Reachy Mini](https://github.com/pollen-robotics/reachy_mini) on ROS 2                       | [https://github.com/openrosde/openrosde-platform-reachy-mini](https://github.com/openrosde/openrosde-platform-reachy-mini) | [docs/robot-platforms/reachy-mini-ros2.md](https://github.com/openrosde/openrosde-platform-reachy-mini/blob/main/docs/robot-platforms/reachy-mini-ros2.md) |

One repository holds a robot on ROS 1 and on ROS 2.
Clone the repository of a robot into `extensions/`, then switch to one of its platforms:

```shell
git clone https://github.com/openrosde/openrosde-platform-fetch.git extensions/openrosde-platform-fetch
bash ./SWITCH-ROBOT-PLATFORM.bash fetch-ros1
```

## 🔌 Devices

A device holds one upstream driver of hardware anyone can buy, such as a gripper, a camera, or an input device, with every model that driver supports, and names no robot.
A setup activates the devices it mounts in `OPENROSDE_ROBOT_EXTENSIONS`, as [Setups](guides/extensions.md#-setups) describes.
The devices below run on ROS 1 and on ROS 2.

| Picture                                                                                     | Device                       | Hardware                                                                   | Repository                                                                                                         |
| ------------------------------------------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| <img src="/img/robots/onrobot.svg" alt="Silhouette of the OnRobot gripper" width="72" />    | `openrosde-device-onrobot`   | The OnRobot RG2 and RG6 grippers                                           | [https://github.com/openrosde/openrosde-device-onrobot](https://github.com/openrosde/openrosde-device-onrobot)     |
| <img src="/img/robots/realsense.svg" alt="Silhouette of the RealSense camera" width="72" /> | `openrosde-device-realsense` | The RealSense cameras                                                      | [https://github.com/openrosde/openrosde-device-realsense](https://github.com/openrosde/openrosde-device-realsense) |
| <img src="/img/robots/spacenav.svg" alt="Silhouette of the SpaceMouse" width="72" />        | `openrosde-device-spacenav`  | Every 3Dconnexion device that `spacenavd` supports, such as the SpaceMouse | [https://github.com/openrosde/openrosde-device-spacenav](https://github.com/openrosde/openrosde-device-spacenav)   |

## ⚖️ Licenses of the Platforms

The `NOTICE` of each platform repository records the licenses of its third-party software, and some of them restrict commercial use.
[Third-Party Software](project/license.md#third-party-software) summarizes the notable terms of each platform.

## ➕ Adding a Platform

A new robot takes a platform repository of its own, `openrosde-platform-<platform>`, which the core finds by name without any change.
[Adding a New Robot Platform](project/contributing.md#adding-a-new-robot-platform) walks through every step.
