"""Sound cues for the Planet Fitness film: the scene list keeps them itself (gym.SFX), as (kind, t, extra).
usage: import gym_events; gym_events.EV"""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import gym
EV = sorted(gym.SFX, key=lambda e: e[1])
