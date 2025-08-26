$(function () {
  $(".u-j-gallery-list").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 1000,
    dots: false,
    centerMode: true,
    cssEase: "linear",
    prevArrow: ".u-j-gallery-list-left",
    nextArrow: ".u-j-gallery-list-right",
  });
});

$(function () {
  $(".u-j-reviews-list").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 1000,
    dots: true,
    centerMode: true,
    cssEase: "linear",
    prevArrow: ".u-j-reviews-list-left",
    nextArrow: ".u-j-reviews-list-right",
  });
});
