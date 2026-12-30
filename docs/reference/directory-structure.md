---
sidebar_label: Directory Structure
sidebar_position: 2
description: The files and folders of the OpenRoSDE core repository and what each one holds.
---

# Directory Structure

The core repository, [https://github.com/openrosde/openrosde](https://github.com/openrosde/openrosde), holds the entry scripts, the shared Docker images, the shared workspaces, and the user overlay.
The platforms and the devices live in repositories of their own, cloned into `extensions/`, as [Platforms & Devices](../platforms.md) lists.

## 📁 Core Repository

```
.env                                     # Default platform configuration.
env/
  user.env                               # User overlay environment template (reference).
  openrosde-ros1.env                     # Settings of ROS 1, which a platform on ROS 1 repeats in its template.
  openrosde-ros2.env                     # Settings of ROS 2, which a platform on ROS 2 repeats in its template.
SETUP-DEVEL-MACHINE.bash                 # Host machine setup script.
BUILD-DOCKER-IMAGE.bash                  # Docker image build/pull script.
RUN-DOCKER-CONTAINER.bash                # Docker container run/enter script.
RUN-TMUX-SESSION.bash                    # Multi-terminal 'tmux' session script.
openrosde                                # One command over these scripts, for a person or a program.
BRINGUP-ROS-ROBOT.bash                   # Robot bringup script.
RESTART-CHRONY-SERVICE.bash              # Host and robot clock sync script.
SWITCH-ROBOT-PLATFORM.bash               # Platform switching script.
SWITCH-ROBOT-SETUP.bash                  # Setup switching script, which clones the extensions of a setup.
scripts/
  load-openrosde-env.bash                # Shared environment loader.
  load-openrosde-settings.bash           # Reads the settings of the selected setup.
  load-env-custom.bash                   # Reads '.env.custom'.
  load-extension-paths.bash              # Resolves the files of the platform and the extensions.
  build-extension-layers.bash            # Builds the Docker layers of the active extensions.
  list-robot-platforms.bash              # Lists the platforms found by name.
  list-robot-setups.bash                 # Lists the setups found by name.
  list-declared-names.bash               # Reads the names that the environment templates declare, for both lists.
  update-git-submodules.bash             # Updates the Git submodules of the core and the extensions, and applies their patches.
  apply-submodule-patches.bash           # Applies the patches of the Git submodules.
  write-env-custom.bash                  # Writes '.env.custom' at a switch, and keeps the settings of a person.
  translate-old-names.bash               # Keeps the names of before 'ros1' and 'ros2' working, with a warning.
  copy-shared-rules.bash                 # Compares or updates the shared rules of the other repositories.
  generate-mesh-glbs.bash                # Gives every robot mesh of the workspaces its GLB file.
  load-session-panes.bash                # Reads the panes of a session from the pane files.
  print-tmux-splash.bash                 # Prints the splash and the help of the 'tmux' sessions.
  <platform>/                            # Optional platform scripts (shell, bringup, Chrony).
cli/
  openrosde_cli/                         # Python package of the state, the dashboard, and the control of a session.
mcp/
  openrosde_mcp/                         # MCP server, through which an AI agent observes a robot and drives a simulation.
  tests/                                 # Tests of the MCP server.
docker/
  docker-compose.yaml                    # Docker service definitions.
  docker-compose-user.yaml               # User overlay (always loaded).
  docker-compose-nvidia.yaml             # GPU overlay for Nvidia support.
  docker-compose-wsl.yaml                # GPU overlay for WSL 2 support.
  openrosde-base/                        # What both base images share.
    mesh2glb/                            # Converter of the robot meshes into GLB files.
    scripts/                             # Container helper scripts.
  openrosde-base-ros1/                   # Shared base Docker image of ROS 1.
    Dockerfile
    patches/                             # Patches of the file service of ROS#.
  openrosde-base-ros2/                   # Shared base Docker image of ROS 2.
    Dockerfile
    patches/                             # Patches of the file service of ROS# on ROS 2.
  user-devel/                            # User overlay image (Layer 3, runtime container).
    Dockerfile
ros1/
  openrosde_catkin_ws/                   # Shared Catkin workspace.
  user_catkin_ws/                        # User overlay Catkin workspace (openrosde_user_launch, openrosde_user_behaviors).
ros2/
  openrosde_colcon_ws/                   # Shared colcon workspace of ROS 2.
  user_colcon_ws/                        # User overlay colcon workspace of ROS 2 (openrosde_user_launch, openrosde_user_behaviors).
docs/                                    # Documentation.
  basic-usage.md
  advanced-usage.md
  command-line.md
  mcp-server.md
  user-overlay.md
  extensions.md
  ros2.md
  robot-models.md
tmux/
  openrosde-ros1.panes                   # Panes of the core in every 'tmux' session on ROS 1.
  openrosde-ros2.panes                   # Panes of the core in every 'tmux' session on ROS 2.
patches/                                 # Submodule patch files.
extensions/                              # Extensions cloned from their own repositories (ignored by Git), such as 'openrosde-platform-<robot>/'.
tests/                                   # Test suites of the scripts, run by 'tests/run.bash'.
ci/                                      # Scripts of the CI, which the workflows of GitHub Actions run.
.github/                                 # GitHub Actions workflows, their composite actions, and their scripts.
```

## 📖 Documentation of the Core

Each page below is a copy of a document of the core repository, which `npm run copy-guides` of the repository of this site makes:

| Document of the core     | Page of this site                                |
| ------------------------ | ------------------------------------------------ |
| `docs/basic-usage.md`    | [Basic Usage](../getting-started/basic-usage.md) |
| `docs/advanced-usage.md` | [Advanced Usage](../guides/advanced-usage.md)    |
| `docs/command-line.md`   | [Command Line](../guides/command-line.md)        |
| `docs/mcp-server.md`     | [MCP Server](../guides/mcp-server.md)            |
| `docs/user-overlay.md`   | [User Overlay](../guides/user-overlay.md)        |
| `docs/extensions.md`     | [Extensions](../guides/extensions.md)            |
| `docs/ros2.md`           | [ROS 2](../guides/ros2.md)                       |
| `docs/robot-models.md`   | [Robot Models](../guides/robot-models.md)        |
| `CONTRIBUTING.md`        | [Contributing](../project/contributing.md)       |

The same command copies these parts of the `README.md` of the core:

- The tables of the robots and of the devices go to [Platforms & Devices](../platforms.md).
- The diagram of the overview goes to the [Introduction](../intro.md).
- The table of the third-party software goes to [License](../project/license.md#third-party-software).
- The tree of the files goes to this page.
