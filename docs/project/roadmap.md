---
sidebar_label: Roadmap
sidebar_position: 1
description: What OpenRoSDE has released, and the work that the milestones of its core plan next.
---

# Roadmap

OpenRoSDE moves forward in releases, which [`CHANGELOG.md`](https://github.com/openrosde/openrosde/blob/main/CHANGELOG.md) of the core records, and the milestones of the core plan its next steps.
This page lists only what a release has shipped and what an open issue or a milestone plans, and the core stays the reference when either changes.

## ✅ Released {/* #released */}

- **3.0.0** (2026-10-16): OpenRoSDE on GitHub under the Apache License 2.0, platforms and devices in repositories of their own, setups, ROS 2 Lyrical beside ROS 1, `tmux` sessions, and robot models over `rosbridge`.
- **2.0.0** (2026-04-14): several robot platforms in one environment, a shared base image with one image per platform, and hosts on Ubuntu 24.04 and WSL 2.
- **1.0.0** (2024-08-17): hosts on Ubuntu 22.04, CPU and GPU machines, and a CUDA base image.
- **0.0.0** (2023-10-18): the first public release of the SDE, a ROS Noetic environment in Docker with Gazebo, RViz, and Terminator.

The minor releases 1.1.0 to 1.3.0, from 2024-08-17 to 2024-08-23, and 2.1.0 to 2.12.0, from 2026-04-14 to 2026-07-09, are in `CHANGELOG.md` with every change.
The versions before 3.0.0 were published as the SDE of Coarobo GK under the MIT License, and their archive remains at [https://gitlab.com/coarobo/SDE](https://gitlab.com/coarobo/SDE).

## 🔁 ROS 2 Beside ROS 1 {/* #ros-2-beside-ros-1 */}

ROS 1 Noetic stays beside ROS 2, since robots such as the Fetch run only on ROS 1, and each platform gains a ROS 2 layer of its own, one at a time, as the [ROS 2](../guides/ros2.md) guide describes.

:::warning

**Everything on ROS 2 has run in simulation or with mock hardware only, and never on a real robot or a real device.**
The maintainers have no access to a real Sciurus17, HSR, or COBOTTA, so those three stay untested on the real robot until someone who has one runs them.

:::

| Platform or device               | ROS 1                                                                 | ROS 2                                                                          | Issue                                                                     |
| -------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `openrosde-platform-turtlebot3`  | <span className="status-pill status-pill--available">Available</span> | In simulation since 3.0.0, never on a real robot                               | [#3](https://github.com/openrosde/openrosde-platform-turtlebot3/issues/3) |
| `openrosde-platform-ur5e`        | <span className="status-pill status-pill--available">Available</span> | In review, in simulation and with mock hardware, never on a real arm           | [#4](https://github.com/openrosde/openrosde-platform-ur5e/issues/4)       |
| `openrosde-platform-kachaka`     | None, since its maker supports ROS 2 alone                            | In review, in simulation, never on a real robot                                | [#24](https://github.com/openrosde/openrosde/issues/24)                   |
| `openrosde-platform-reachy-mini` | None, since its driver is written for ROS 2 alone                     | In review, in simulation, never on a real robot                                | [#25](https://github.com/openrosde/openrosde/issues/25)                   |
| `openrosde-platform-sciurus17`   | <span className="status-pill status-pill--available">Available</span> | Planned, from the ROS 2 branch of its upstream                                 | [#3](https://github.com/openrosde/openrosde-platform-sciurus17/issues/3)  |
| `openrosde-platform-cobotta`     | <span className="status-pill status-pill--available">Available</span> | Planned, from the ROS 2 driver of DENSO                                        | [#3](https://github.com/openrosde/openrosde-platform-cobotta/issues/3)    |
| `openrosde-platform-hsr`         | <span className="status-pill status-pill--available">Available</span> | Planned, in simulation                                                         | [#3](https://github.com/openrosde/openrosde-platform-hsr/issues/3)        |
| `openrosde-platform-fetch`       | <span className="status-pill status-pill--available">Available</span> | Not planned, since the Fetch runs only on ROS 1                                | None                                                                      |
| `openrosde-device-onrobot`       | <span className="status-pill status-pill--available">Available</span> | In review, with a simulated Compute Box and in Gazebo, never on a real gripper | [#4](https://github.com/openrosde/openrosde-device-onrobot/issues/4)      |
| `openrosde-device-realsense`     | <span className="status-pill status-pill--available">Available</span> | In review, never with a real camera                                            | [#4](https://github.com/openrosde/openrosde-device-realsense/issues/4)    |
| `openrosde-device-spacenav`      | <span className="status-pill status-pill--available">Available</span> | In review, never with a real SpaceMouse                                        | [#3](https://github.com/openrosde/openrosde-device-spacenav/issues/3)     |

"In review" means that the work waits for the pull request [openrosde/openrosde#29](https://github.com/openrosde/openrosde/pull/29) of the core, and that no release has it yet.
The issue that gathers this work is [openrosde/openrosde#2](https://github.com/openrosde/openrosde/issues/2).

## 🗺️ Planned {/* #planned */}

Each row is a milestone of the core, which stays open until all of its work is done, and "In review" has the meaning it has above.

| Work                                                                     | Milestone                                                         | Issues                                                                                                                                                                                                                                                                                                                                               | Status                                                               |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| The platforms and the devices on ROS 2, beside ROS 1                     | [Milestone 1](https://github.com/openrosde/openrosde/milestone/1) | [#2](https://github.com/openrosde/openrosde/issues/2), [#17](https://github.com/openrosde/openrosde/issues/17), [#18](https://github.com/openrosde/openrosde/issues/18), [#31](https://github.com/openrosde/openrosde/issues/31)                                                                                                                     | <span className="status-pill status-pill--progress">In review</span> |
| A dashboard in every `tmux` session, and Terminator removed              | [Milestone 2](https://github.com/openrosde/openrosde/milestone/2) | [#3](https://github.com/openrosde/openrosde/issues/3), [#19](https://github.com/openrosde/openrosde/issues/19), [#20](https://github.com/openrosde/openrosde/issues/20), [#21](https://github.com/openrosde/openrosde/issues/21)                                                                                                                     | <span className="status-pill status-pill--progress">In review</span> |
| One command, `openrosde`, over the entry scripts                         | [Milestone 3](https://github.com/openrosde/openrosde/milestone/3) | [#22](https://github.com/openrosde/openrosde/issues/22)                                                                                                                                                                                                                                                                                              | <span className="status-pill status-pill--progress">In review</span> |
| An MCP server, through which an AI agent observes and starts simulations | [Milestone 4](https://github.com/openrosde/openrosde/milestone/4) | [#23](https://github.com/openrosde/openrosde/issues/23)                                                                                                                                                                                                                                                                                              | <span className="status-pill status-pill--progress">In review</span> |
| The Kachaka                                                              | [Milestone 5](https://github.com/openrosde/openrosde/milestone/5) | [#24](https://github.com/openrosde/openrosde/issues/24)                                                                                                                                                                                                                                                                                              | <span className="status-pill status-pill--progress">In review</span> |
| The Reachy Mini                                                          | [Milestone 6](https://github.com/openrosde/openrosde/milestone/6) | [#25](https://github.com/openrosde/openrosde/issues/25)                                                                                                                                                                                                                                                                                              | <span className="status-pill status-pill--progress">In review</span> |
| OpenRoIS, so that one application can drive many robots                  | [Milestone 7](https://github.com/openrosde/openrosde/milestone/7) | [#26](https://github.com/openrosde/openrosde/issues/26)                                                                                                                                                                                                                                                                                              | <span className="status-pill status-pill--progress">In review</span> |
| A reliable CI and distribution                                           | [Milestone 8](https://github.com/openrosde/openrosde/milestone/8) | [#12](https://github.com/openrosde/openrosde/issues/12), [#13](https://github.com/openrosde/openrosde/issues/13), [#16](https://github.com/openrosde/openrosde/issues/16), [#27](https://github.com/openrosde/openrosde/issues/27), [#28](https://github.com/openrosde/openrosde/issues/28), [#30](https://github.com/openrosde/openrosde/issues/30) | <span className="status-pill status-pill--planned">Planned</span>    |

`RUN-TERMINATOR-TERMINAL.bash` and `terminator/` are deprecated since 3.0.0 in favor of `RUN-TMUX-SESSION.bash` and `tmux/`.

## 🔭 Follow the Work {/* #follow-the-work */}

The plans live on GitHub, and [Contributing](contributing.md) describes how to take part:

- Open issues: [https://github.com/openrosde/openrosde/issues](https://github.com/openrosde/openrosde/issues)
- Milestones: [https://github.com/openrosde/openrosde/milestones](https://github.com/openrosde/openrosde/milestones)
- Release notes of 3.0.0: [https://github.com/openrosde/openrosde/releases/tag/v3.0.0](https://github.com/openrosde/openrosde/releases/tag/v3.0.0)
