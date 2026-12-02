FROM mcr.microsoft.com/devcontainers/python:1-3.12-bookworm

# Node is installed by the devcontainer feature; the stale Yarn apt source is unnecessary.
RUN rm -f /etc/apt/sources.list.d/yarn.list

USER vscode
