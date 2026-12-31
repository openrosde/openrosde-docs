---
sidebar_label: Roadmap
sidebar_position: 1
description: What OpenRoSDE has released, and the work that the milestones of its core plan next.
---

# Roadmap

OpenRoSDE moves forward in releases, which [`CHANGELOG.md`](https://github.com/openrosde/openrosde/blob/main/CHANGELOG.md) of the core records, and the milestones of the core plan its next steps.
This page lists only what a release has shipped and what an open issue or a milestone plans, and the core stays the reference when either changes.

## ✅ Released {/* #released */}

- **v4.0.0** (2026-12-31): ROS 2 on every device and on every robot but the Fetch, as an experiment beside ROS 1, a dashboard in every `tmux` session, the `openrosde` command, and an MCP server for AI agents.
- **v3.1.0** (2026-12-31): the first versions of the robots and devices in their own repositories, which carry the first two numbers of the core that they go with.
- **v3.0.0** (2026-10-16): OpenRoSDE on GitHub under the Apache License 2.0, platforms and devices in repositories of their own, setups, ROS 2 Lyrical beside ROS 1, `tmux` sessions, and robot models over `rosbridge`.
- **v2.0.0** (2026-04-14): several robot platforms in one environment, a shared base image with one image per platform, and hosts on Ubuntu 24.04 and WSL 2.
- **v1.0.0** (2024-08-17): hosts on Ubuntu 22.04, CPU and GPU machines, and a CUDA base image.
- **v0.0.0** (2023-10-18): the first public release of the SDE, a ROS Noetic environment in Docker with Gazebo, RViz, and Terminator.

The minor releases `v1.1.0` to `v1.3.0`, from 2024-08-17 to 2024-08-23, and `v2.1.0` to `v2.12.0`, from 2026-04-14 to 2026-07-09, are in `CHANGELOG.md` with every change.
The versions before `v3.0.0` were published as the SDE of Coarobo GK under the MIT License, and their archive remains at [https://gitlab.com/coarobo/SDE](https://gitlab.com/coarobo/SDE).

## 🔁 ROS 2 Beside ROS 1 {/* #ros-2-beside-ros-1 */}

ROS 1 Noetic stays beside ROS 2, since robots such as the Fetch run only on ROS 1, and each platform gains a ROS 2 layer of its own, one at a time, as the [ROS 2](../guides/ros2.md) guide describes.

:::warning

**ROS 2 is experimental, and no real robot has moved on it yet.**
The driver of the UR5e has read the state of a real arm and of its gripper, and a real RealSense D435i has run, while everything else on ROS 2 has run in simulation or with mock hardware only.
The maintainers have no access to a real Sciurus17, HSR, or COBOTTA, so those three stay untested on the real robot until someone who has one runs them.

:::

| Platform or device               | ROS 1                                                                 | ROS 2                                                                   | What has run on ROS 2                                                                | Issue                                                                     |
| -------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `openrosde-platform-turtlebot3`  | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | Gazebo, never a real robot                                                           | [#3](https://github.com/openrosde/openrosde-platform-turtlebot3/issues/3) |
| `openrosde-platform-ur5e`        | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | Gazebo and a simulated controller, and it has read a real arm without moving it      | [#4](https://github.com/openrosde/openrosde-platform-ur5e/issues/4)       |
| `openrosde-platform-kachaka`     | None, since its maker supports ROS 2 alone                            | <span className="status-pill status-pill--progress">Experimental</span> | A simulated robot, never a real one                                                  | [#24](https://github.com/openrosde/openrosde/issues/24)                   |
| `openrosde-platform-reachy-mini` | None, since its driver is written for ROS 2 alone                     | <span className="status-pill status-pill--progress">Experimental</span> | MuJoCo, never a real robot                                                           | [#25](https://github.com/openrosde/openrosde/issues/25)                   |
| `openrosde-platform-sciurus17`   | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | Gazebo and simulated motors, never a real robot                                      | [#3](https://github.com/openrosde/openrosde-platform-sciurus17/issues/3)  |
| `openrosde-platform-cobotta`     | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | Gazebo, never a real robot, whose maker provides no driver on ROS 2                  | [#3](https://github.com/openrosde/openrosde-platform-cobotta/issues/3)    |
| `openrosde-platform-hsr`         | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | Gazebo, never a real robot                                                           | [#3](https://github.com/openrosde/openrosde-platform-hsr/issues/3)        |
| `openrosde-platform-fetch`       | <span className="status-pill status-pill--available">Available</span> | Not planned                                                             | Nothing, since no driver on ROS 2 was found for the Fetch                            | None                                                                      |
| `openrosde-device-onrobot`       | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | A simulated Compute Box and Gazebo, and it has read a real gripper without moving it | [#4](https://github.com/openrosde/openrosde-device-onrobot/issues/4)      |
| `openrosde-device-realsense`     | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | One real D435i, never two cameras together                                           | [#4](https://github.com/openrosde/openrosde-device-realsense/issues/4)    |
| `openrosde-device-spacenav`      | <span className="status-pill status-pill--available">Available</span> | <span className="status-pill status-pill--progress">Experimental</span> | The messages of a simulated SpaceMouse, never a real one                             | [#3](https://github.com/openrosde/openrosde-device-spacenav/issues/3)     |

"Experimental" means that the work is there and passes its checks in simulation, and that no real robot has moved with it yet.
The issue that gathers this work is [openrosde/openrosde#2](https://github.com/openrosde/openrosde/issues/2).

## 🗺️ Planned {/* #planned */}

Each row is a milestone of the core, which stays open until all of its work is done.

| Work                                                                                                   | Milestone                                                         | Issues                                                                                                                                                                  | Status                                                                 |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| The first motions of real robots on ROS 2, and a simulation that never reaches a real robot by mistake | [Milestone 1](https://github.com/openrosde/openrosde/milestone/1) | [#2](https://github.com/openrosde/openrosde/issues/2), [#32](https://github.com/openrosde/openrosde/issues/32), [#35](https://github.com/openrosde/openrosde/issues/35) | <span className="status-pill status-pill--progress">In progress</span> |
| The `openrosde` command, smoother for a new user                                                       | [Milestone 3](https://github.com/openrosde/openrosde/milestone/3) | [#33](https://github.com/openrosde/openrosde/issues/33), [#34](https://github.com/openrosde/openrosde/issues/34)                                                        | <span className="status-pill status-pill--progress">In progress</span> |
| The MCP server, whose first whole session with an agent remains                                        | [Milestone 4](https://github.com/openrosde/openrosde/milestone/4) | [#23](https://github.com/openrosde/openrosde/issues/23)                                                                                                                 | <span className="status-pill status-pill--progress">In progress</span> |
| The Kachaka, whose first start on a real robot remains                                                 | [Milestone 5](https://github.com/openrosde/openrosde/milestone/5) | [#24](https://github.com/openrosde/openrosde/issues/24)                                                                                                                 | <span className="status-pill status-pill--progress">In progress</span> |
| The Reachy Mini, whose first start on a real robot remains                                             | [Milestone 6](https://github.com/openrosde/openrosde/milestone/6) | [#25](https://github.com/openrosde/openrosde/issues/25)                                                                                                                 | <span className="status-pill status-pill--progress">In progress</span> |
| A registry that holds only the images in use                                                           | [Milestone 8](https://github.com/openrosde/openrosde/milestone/8) | [#30](https://github.com/openrosde/openrosde/issues/30)                                                                                                                 | <span className="status-pill status-pill--progress">In progress</span> |

## 🔭 Follow the Work {/* #follow-the-work */}

The plans live on GitHub, and [Contributing](contributing.md) describes how to take part:

- Open issues: [https://github.com/openrosde/openrosde/issues](https://github.com/openrosde/openrosde/issues)
- Milestones: [https://github.com/openrosde/openrosde/milestones](https://github.com/openrosde/openrosde/milestones)
- Release notes of `v4.0.0`: [https://github.com/openrosde/openrosde/releases/tag/v4.0.0](https://github.com/openrosde/openrosde/releases/tag/v4.0.0)
