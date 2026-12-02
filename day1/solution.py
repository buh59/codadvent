print(
    bytes(map(lambda b: int(b, 2), open("message", "r").read().split())).decode("utf-8")
)
