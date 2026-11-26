namespace SpriteKind {
    export const FinishLine = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Pedro.isHittingTile(CollisionDirection.Bottom)) {
        Pedro.setVelocity(0, -200)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Finishline`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level4`)
    Pedro.setVelocity(0, -600)
    Pedro.setPosition(3, 7)
})
let Pedro: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`level1`)
Pedro = sprites.create(assets.image`Pedro`, SpriteKind.Player)
controller.moveSprite(Pedro, 100, 0)
Pedro.ay = 300
Pedro.setVelocity(50, 50)
scene.cameraFollowSprite(Pedro)
game.splash("Welcome to my platformer!", "I still might need to fix some bugs")
forever(function () {
    if (Pedro.vx < 0) {
        animation.runImageAnimation(
        Pedro,
        assets.animation`myAnim1`,
        100,
        true
        )
    } else if (Pedro.vx > 0) {
        animation.runImageAnimation(
        Pedro,
        assets.animation`myAnim`,
        100,
        true
        )
    } else {
        animation.stopAnimation(animation.AnimationTypes.All, Pedro)
    }
})
