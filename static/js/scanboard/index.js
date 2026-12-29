$(function () {
  // 通过jQuery的shCircleLoader插件实现加载动画  详见 https://www.jq22.com/jquery-info526
  $("#loader").shCircleLoader({ color: "#00c8e6" });

  document.onreadystatechange = subSomething;

  function subSomething() {
    if (document.readyState === "complete") {
      $("#loader").hide();
    }
  }

  //顶部时间
  function getTime() {
    let myDate = new Date();
    let myYear = myDate.getFullYear(); //获取完整的年份(4位,1970-????)
    let myMonth = myDate.getMonth() + 1; //获取当前月份(0-11,0代表1月)
    let myToday = myDate.getDate(); //获取当前日(1-31)
    let myDay = myDate.getDay(); //获取当前星期X(0-6,0代表星期天)
    let myHour = myDate.getHours(); //获取当前小时数(0-23)
    let myMinute = myDate.getMinutes(); //获取当前分钟数(0-59)
    let mySecond = myDate.getSeconds(); //获取当前秒数(0-59)
    let week = [
      "星期日",
      "星期一",
      "星期二",
      "星期三",
      "星期四",
      "星期五",
      "星期六",
    ];
    let nowTime;

    nowTime =
      myYear +
      "-" +
      fillZero(myMonth) +
      "-" +
      fillZero(myToday) +
      "&nbsp;&nbsp;" +
      week[myDay] +
      "&nbsp;&nbsp;" +
      fillZero(myHour) +
      ":" +
      fillZero(myMinute) +
      ":" +
      fillZero(mySecond);
    $(".topTime").html(nowTime);
  }

  function fillZero(str) {
    let realNum;
    if (str < 10) {
      realNum = "0" + str;
    } else {
      realNum = str;
    }
    return realNum;
  }

  setInterval(getTime, 1000);

  function totalNum(obj, speed) {
    let singalNum = 0;
    let timer;
    let totalNum = obj.attr("total");

    if (totalNum) {
      timer = setInterval(function () {
        singalNum += speed;
        if (singalNum >= totalNum) {
          singalNum = totalNum;
          clearInterval(timer);
        }
        obj.html(singalNum);
      }, 1);
    }
  }

  if (heatmapData !== undefined) {
    //高德地图
    if (AMap !== undefined) {
      let myMap = new AMap.Map("myMap", {
        resizeEnable: true,
        zoom: 10,
        mapStyle: "amap://styles/darkblue",
        center: [104.04303, 30.64235],
      });
      let heatmap;
      myMap.plugin(["AMap.Heatmap"], function () {
        //初始化heatmap对象
        heatmap = new AMap.Heatmap(myMap, {
          radius: 25,
          opacity: [0, 0.8],
        });
        heatmap.setDataSet({
          data: heatmapData,
          max: 100,
        });
      });
    }
  }

  let infoWindow = new AMap.InfoWindow({
    offset: new AMap.Pixel(16, -36),
  });

  function markerClick(e) {
    infoWindow.setContent(e.target.content);
    infoWindow.open(myMap, e.target.getPosition());
  }

  myMap.on("click", function () {
    infoWindow.close();
  });

  //运单状态文字滚动
  $("#FontScroll").FontScroll({ time: 3000, num: 1 });
});
